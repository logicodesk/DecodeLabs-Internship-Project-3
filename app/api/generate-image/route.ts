import { NextRequest, NextResponse } from "next/server";
import { getAuthUserProfile } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

// ─── Constants ───────────────────────────────────────────────────────────────

const STABILITY_API = "https://api.stability.ai/v2beta/stable-image/generate/core";
const POLLINATIONS_BASE = "https://image.pollinations.ai";

const ASPECT_RATIO_MAP: Record<string, string> = {
  "1:1": "1:1",
  "16:9": "16:9",
  "9:16": "9:16",
  "4:5": "4:5",
  "3:2": "3:2",
};

// Errors that mean Stability AI credits are exhausted or unavailable
const STABILITY_FALLBACK_CODES = new Set([402, 429, 503, 500]);

// ─── Schema ──────────────────────────────────────────────────────────────────

const GenerateSchema = z.object({
  prompt: z.string().min(1).max(2000),
  enhancedPrompt: z.string().max(2000).optional(),
  resolution: z.enum(["512x512", "768x768", "1024x1024", "1024x1536", "1536x1024"]),
  aspectRatio: z.enum(["1:1", "16:9", "9:16", "4:5", "3:2"]),
  count: z.union([z.literal(1), z.literal(2), z.literal(4)]),
});

// ─── Stability AI ────────────────────────────────────────────────────────────

/**
 * Generate a single image via Stability AI.
 * Returns base64 data URL on success.
 * Throws with a `statusCode` property so callers can decide to fallback.
 */
async function generateStabilityImage(prompt: string, aspectRatio: string): Promise<string> {
  const apiKey = process.env.STABILITY_API_KEY;
  if (!apiKey) {
    const err = new Error("STABILITY_API_KEY not set") as Error & { statusCode: number };
    err.statusCode = 0;
    throw err;
  }

  const formData = new FormData();
  formData.append("prompt", prompt);
  formData.append("aspect_ratio", ASPECT_RATIO_MAP[aspectRatio] || "1:1");
  formData.append("output_format", "jpeg");

  const response = await fetch(STABILITY_API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "image/*",
    },
    body: formData,
    signal: AbortSignal.timeout(60000),
  });

  if (!response.ok) {
    const errorText = await response.text();
    const err = new Error(
      `Stability AI error ${response.status}: ${errorText}`
    ) as Error & { statusCode: number };
    err.statusCode = response.status;
    throw err;
  }

  const arrayBuffer = await response.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");
  return `data:image/jpeg;base64,${base64}`;
}

// ─── Pollinations (fallback) ─────────────────────────────────────────────────

function parseResolution(resolution: string): { width: number; height: number } {
  const [w, h] = resolution.split("x").map(Number);
  return { width: w || 512, height: h || 512 };
}

/**
 * Generate a single image via Pollinations and return a URL string.
 * Pollinations images are loaded by the browser directly (no server-side fetch).
 */
function buildPollinationsUrl(prompt: string, width: number, height: number, seed: number): string {
  const encodedPrompt = encodeURIComponent(prompt);
  const params = new URLSearchParams({
    width: width.toString(),
    height: height.toString(),
    model: "flux",
    nologo: "true",
    enhance: "false",
    seed: seed.toString(),
  });
  return `${POLLINATIONS_BASE}/prompt/${encodedPrompt}?${params.toString()}`;
}

// ─── Provider with fallback ───────────────────────────────────────────────────

type GenerationResult = {
  imageUrls: string[];
  model: string;
};

async function generateImages(
  prompt: string,
  resolution: string,
  aspectRatio: string,
  count: number
): Promise<GenerationResult> {
  // 1. Try Stability AI
  try {
    const imagePromises = Array.from({ length: count }, () =>
      generateStabilityImage(prompt, aspectRatio)
    );
    const imageUrls = await Promise.all(imagePromises);
    console.log("[generate-image] Used Stability AI");
    return { imageUrls, model: "stability-core" };
  } catch (err: unknown) {
    const statusCode = (err as { statusCode?: number }).statusCode ?? 0;
    const shouldFallback = STABILITY_FALLBACK_CODES.has(statusCode) || statusCode === 0;

    if (!shouldFallback) {
      // Unexpected error — don't fallback, bubble it up
      throw err;
    }

    console.warn(
      `[generate-image] Stability AI unavailable (${statusCode}). Falling back to Pollinations.`
    );
  }

  // 2. Fallback to Pollinations URLs (browser loads these directly)
  const { width, height } = parseResolution(resolution);
  const imageUrls = Array.from({ length: count }, (_, i) =>
    buildPollinationsUrl(
      prompt,
      width,
      height,
      Math.floor(Math.random() * 1000000) + i * 12345
    )
  );
  console.log("[generate-image] Used Pollinations fallback");
  return { imageUrls, model: "pollinations-flux" };
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthUserProfile();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = GenerateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid parameters: " + parsed.error.message },
        { status: 400 }
      );
    }

    const { prompt, enhancedPrompt, resolution, aspectRatio, count } = parsed.data;
    const activePrompt = enhancedPrompt || prompt;

    // Ensure user exists in DB
    const { error: upsertError } = await supabase.from("users").upsert({
      id: user.id,
      email: user.email,
      first_name: user.firstName,
      last_name: user.lastName,
      image_url: user.imageUrl,
    });

    if (upsertError) {
      console.error("Supabase user upsert error:", upsertError);
      return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
    }

    // Generate images — auto-fallback to Pollinations if Stability AI fails
    const { imageUrls, model } = await generateImages(
      activePrompt,
      resolution,
      aspectRatio,
      count
    );

    // Save to DB
    const { data: generation, error } = await supabase
      .from("generations")
      .insert({
        user_id: user.id,
        prompt,
        enhanced_prompt: enhancedPrompt || null,
        image_urls: imageUrls,
        resolution,
        aspect_ratio: aspectRatio,
        count,
        model,
        favorite: false,
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
    }

    const mappedGeneration = {
      ...generation,
      userId: generation.user_id,
      enhancedPrompt: generation.enhanced_prompt,
      imageUrls: generation.image_urls,
      aspectRatio: generation.aspect_ratio,
      createdAt: generation.created_at,
      updatedAt: generation.updated_at,
    };

    return NextResponse.json({ success: true, data: { generation: mappedGeneration } });
  } catch (error) {
    console.error("[generate-image] Error:", error);
    return NextResponse.json(
      { success: false, error: "Image generation failed. Please try again." },
      { status: 500 }
    );
  }
}
