import { NextRequest, NextResponse } from "next/server";
import { getAuthUserProfile } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

const STABILITY_API = "https://api.stability.ai/v2beta/stable-image/generate/core";

const GenerateSchema = z.object({
  prompt: z.string().min(1).max(2000),
  enhancedPrompt: z.string().max(2000).optional(),
  resolution: z.enum(["512x512", "768x768", "1024x1024", "1024x1536", "1536x1024"]),
  aspectRatio: z.enum(["1:1", "16:9", "9:16", "4:5", "3:2"]),
  count: z.union([z.literal(1), z.literal(2), z.literal(4)]),
});

// Map our aspect ratio format to Stability AI format
const ASPECT_RATIO_MAP: Record<string, string> = {
  "1:1": "1:1",
  "16:9": "16:9",
  "9:16": "9:16",
  "4:5": "4:5",
  "3:2": "3:2",
};

async function generateStabilityImage(prompt: string, aspectRatio: string): Promise<string> {
  const apiKey = process.env.STABILITY_API_KEY;
  if (!apiKey) throw new Error("STABILITY_API_KEY is not set");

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
    throw new Error(`Stability AI error ${response.status}: ${errorText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");
  return `data:image/jpeg;base64,${base64}`;
}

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

    // Generate images via Stability AI (parallel)
    const imagePromises = Array.from({ length: count }, () =>
      generateStabilityImage(activePrompt, aspectRatio)
    );
    const imageUrls = await Promise.all(imagePromises);

    // Save generation to DB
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
        model: "stability-core",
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
