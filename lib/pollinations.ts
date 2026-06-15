/**
 * Pollinations AI Integration
 * Free, no API key required.
 * Docs: https://pollinations.ai
 */

export interface GenerateImageOptions {
  prompt: string;
  width?: number;
  height?: number;
  seed?: number;
  model?: string;
  nologo?: boolean;
  enhance?: boolean;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  width: number;
  height: number;
  seed: number;
}

const POLLINATIONS_BASE = "https://image.pollinations.ai";
const POLLINATIONS_TEXT_BASE = "https://text.pollinations.ai";

/**
 * Build a Pollinations image URL from options
 */
export function buildPollinationsUrl(options: GenerateImageOptions): string {
  const {
    prompt,
    width = 1024,
    height = 1024,
    seed,
    model = "flux",
    nologo = true,
    enhance = false,
  } = options;

  const encodedPrompt = encodeURIComponent(prompt);
  const params = new URLSearchParams();

  params.set("width", width.toString());
  params.set("height", height.toString());
  params.set("model", model);
  params.set("nologo", nologo.toString());
  params.set("enhance", enhance.toString());

  if (seed !== undefined) {
    params.set("seed", seed.toString());
  }

  return `${POLLINATIONS_BASE}/prompt/${encodedPrompt}?${params.toString()}`;
}

/**
 * Parse resolution string to width/height
 */
export function parseResolution(resolution: string): { width: number; height: number } {
  const [width, height] = resolution.split("x").map(Number);
  return { width: width || 1024, height: height || 1024 };
}

/**
 * Generate multiple image URLs (Pollinations supports different seeds per image)
 */
export function generateImageUrls(
  prompt: string,
  resolution: string,
  count: number
): string[] {
  const { width, height } = parseResolution(resolution);
  const urls: string[] = [];

  for (let i = 0; i < count; i++) {
    const seed = Math.floor(Math.random() * 1000000) + i * 12345;
    urls.push(
      buildPollinationsUrl({
        prompt,
        width,
        height,
        seed,
        model: "flux",
        nologo: true,
      })
    );
  }

  return urls;
}

/**
 * Enhance a text prompt using Pollinations text model (Mistral)
 */
export async function enhancePromptWithAI(rawPrompt: string): Promise<string> {
  const systemPrompt = `You are an expert AI art prompt engineer. Transform the user's simple prompt into a highly detailed, cinematic, and artistic prompt for AI image generation. 

Rules:
- Add artistic style descriptors (cinematic lighting, volumetric fog, etc.)
- Include quality modifiers (8k, highly detailed, photorealistic, etc.)
- Add mood and atmosphere
- Keep it under 200 words
- Return ONLY the enhanced prompt, nothing else

Examples:
Input: "a cat"
Output: "A majestic Persian cat sitting on an ornate velvet throne, cinematic lighting, ultra-detailed fur texture, golden hour ambiance, bokeh background, professional photography, 8k quality, award-winning composition"

Input: "sunset over mountains"  
Output: "Breathtaking alpine sunset casting golden and crimson hues across snow-capped mountain peaks, volumetric clouds, dramatic sky, photorealistic landscape photography, ultra-wide angle, 8k HDR, National Geographic quality"`;

  const encodedSystem = encodeURIComponent(systemPrompt);
  const encodedPrompt = encodeURIComponent(rawPrompt);

  try {
    const url = `${POLLINATIONS_TEXT_BASE}/${encodedPrompt}?model=openai&system=${encodedSystem}&seed=${Date.now()}&json=false`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "text/plain",
      },
      // Adding a reasonable timeout so the UI doesn't hang forever
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.warn(`Pollinations text API failed (${response.status}). Using local fallback.`);
      return performLocalEnhancement(rawPrompt);
    }

    const enhanced = await response.text();
    
    // Sometimes the API returns a rate limit message anyway in 200 OK
    if (enhanced.toLowerCase().includes("too many requests") || enhanced.trim() === "") {
      return performLocalEnhancement(rawPrompt);
    }

    return enhanced.trim();
  } catch (error) {
    console.warn("Error enhancing prompt, using local fallback:", error);
    return performLocalEnhancement(rawPrompt);
  }
}

/**
 * Fallback local enhancement if the API is rate-limited or fails
 */
function performLocalEnhancement(prompt: string): string {
  const modifiers = [
    "highly detailed",
    "8k resolution",
    "cinematic lighting",
    "masterpiece",
    "photorealistic",
    "stunning digital art"
  ];
  
  // If the prompt is already long, just return it
  if (prompt.length > 100) return prompt;
  
  return `${prompt}, ${modifiers.join(", ")}`;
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
