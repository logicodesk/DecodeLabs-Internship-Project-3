/**
 * Image generation via Pollinations AI (server-side pre-fetch)
 * Images are fetched server-side and returned as base64 data URLs,
 * so the browser displays them instantly without a second round-trip.
 */

const POLLINATIONS_BASE = "https://image.pollinations.ai";

export interface GenerateImageOptions {
  prompt: string;
  width?: number;
  height?: number;
  seed?: number;
}

/**
 * Parse resolution string to width/height
 */
export function parseResolution(resolution: string): { width: number; height: number } {
  const [width, height] = resolution.split("x").map(Number);
  return { width: width || 512, height: height || 512 };
}

/**
 * Build a Pollinations image URL
 */
function buildPollinationsUrl(options: GenerateImageOptions): string {
  const { prompt, width = 512, height = 512, seed } = options;
  const encodedPrompt = encodeURIComponent(prompt);
  const params = new URLSearchParams({
    width: width.toString(),
    height: height.toString(),
    model: "flux",
    nologo: "true",
    enhance: "false",
  });
  if (seed !== undefined) params.set("seed", seed.toString());
  return `${POLLINATIONS_BASE}/prompt/${encodedPrompt}?${params.toString()}`;
}

/**
 * Fetch a single image from Pollinations server-side and return as base64 data URL
 */
async function fetchImageAsBase64(options: GenerateImageOptions): Promise<string> {
  const url = buildPollinationsUrl(options);

  const response = await fetch(url, {
    signal: AbortSignal.timeout(55000), // 55s timeout
    headers: { "User-Agent": "Mozilla/5.0" },
  });

  if (!response.ok) {
    throw new Error(`Pollinations fetch failed: ${response.status}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");
  const contentType = response.headers.get("content-type") || "image/jpeg";
  return `data:${contentType};base64,${base64}`;
}

/**
 * Generate multiple images and return base64 data URLs
 */
export async function generateImagesHF(
  prompt: string,
  resolution: string,
  count: number
): Promise<string[]> {
  const { width, height } = parseResolution(resolution);

  const promises = Array.from({ length: count }, (_, i) =>
    fetchImageAsBase64({
      prompt,
      width,
      height,
      seed: Math.floor(Math.random() * 1000000) + i * 12345,
    })
  );

  return Promise.all(promises);
}

/**
 * Validate generation parameters
 */
export function validateGenerationParams(params: {
  prompt: string;
  resolution: string;
  aspectRatio: string;
  count: number;
}): { valid: boolean; error?: string } {
  if (!params.prompt || params.prompt.trim().length === 0) {
    return { valid: false, error: "Prompt cannot be empty" };
  }
  if (params.prompt.length > 2000) {
    return { valid: false, error: "Prompt must be under 2000 characters" };
  }
  const validResolutions = ["512x512", "768x768", "1024x1024", "1024x1536", "1536x1024"];
  if (!validResolutions.includes(params.resolution)) {
    return { valid: false, error: "Invalid resolution selected" };
  }
  const validAspectRatios = ["1:1", "16:9", "9:16", "4:5", "3:2"];
  if (!validAspectRatios.includes(params.aspectRatio)) {
    return { valid: false, error: "Invalid aspect ratio selected" };
  }
  const validCounts = [1, 2, 4];
  if (!validCounts.includes(params.count)) {
    return { valid: false, error: "Invalid image count selected" };
  }
  return { valid: true };
}

/**
 * Enhance prompt locally (fast, no external API needed)
 */
export async function enhancePromptHF(rawPrompt: string): Promise<string> {
  if (rawPrompt.length > 100) return rawPrompt;
  const modifiers = [
    "highly detailed",
    "8k resolution",
    "cinematic lighting",
    "masterpiece",
    "photorealistic",
    "stunning digital art",
    "professional photography",
    "sharp focus",
  ];
  return `${rawPrompt}, ${modifiers.join(", ")}`;
}
