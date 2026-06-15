import { NextRequest, NextResponse } from "next/server";
import { getAuthUserId } from "@/lib/auth";
import { z } from "zod";

const EnhanceSchema = z.object({
  prompt: z.string().min(1).max(500),
});

// Detect subject type from prompt keywords
function detectSubjectType(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.match(/portrait|person|face|woman|man|girl|boy|human|people|character/)) return "portrait";
  if (p.match(/landscape|mountain|forest|ocean|sky|nature|outdoor|field|valley|river|lake/)) return "landscape";
  if (p.match(/city|urban|street|building|architecture|skyline|downtown|alley/)) return "urban";
  if (p.match(/animal|cat|dog|lion|tiger|bird|wolf|horse|dragon|creature|beast/)) return "animal";
  if (p.match(/food|meal|dish|cuisine|drink|coffee|cake|fruit|vegetable/)) return "food";
  if (p.match(/space|galaxy|planet|stars|nebula|cosmos|universe|astronaut/)) return "space";
  if (p.match(/fantasy|magic|wizard|elf|fairy|mythical|enchant|castle|sword/)) return "fantasy";
  if (p.match(/sci.fi|robot|cyborg|futuristic|cyberpunk|neon|tech|mech/)) return "scifi";
  if (p.match(/abstract|geometric|pattern|art|painting|surreal|dream/)) return "abstract";
  return "general";
}

// Detect mood/time of day
function detectMood(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.match(/sunset|dusk|golden hour|evening/)) return "golden hour";
  if (p.match(/night|dark|midnight|moonlight|noir/)) return "night";
  if (p.match(/morning|dawn|sunrise/)) return "dawn";
  if (p.match(/fog|mist|rain|storm|cloudy/)) return "moody";
  if (p.match(/bright|sunny|happy|cheerful|vibrant/)) return "vibrant";
  return "cinematic";
}

// Type-specific enhancement templates
const ENHANCEMENT_TEMPLATES: Record<string, (prompt: string, mood: string) => string> = {
  portrait: (prompt, mood) =>
    `${prompt}, professional portrait photography, ${mood} lighting, shallow depth of field, bokeh background, sharp facial features, skin texture detail, 85mm lens, f/1.8 aperture, studio quality, award-winning photography, 8K resolution, ultra-detailed`,

  landscape: (prompt, mood) =>
    `${prompt}, epic landscape photography, ${mood} lighting, dramatic sky, volumetric clouds, god rays, ultra-wide angle lens, foreground interest, leading lines, vivid natural colors, National Geographic quality, long exposure, 8K resolution, ultra-detailed`,

  urban: (prompt, mood) =>
    `${prompt}, architectural photography, ${mood} atmosphere, dramatic perspective, intricate details, urban textures, professional city photography, HDR, tack sharp, 24mm wide angle, neon reflections, cinematic color grading, 8K resolution`,

  animal: (prompt, mood) =>
    `${prompt}, wildlife photography, ${mood} lighting, natural habitat, fur/feather texture detail, sharp eyes, shallow depth of field, telephoto lens, National Geographic style, motion freeze, vivid colors, 8K resolution, ultra-detailed`,

  food: (prompt, mood) =>
    `${prompt}, professional food photography, ${mood} soft lighting, macro lens, shallow depth of field, steam and texture details, appetizing colors, styled plating, cookbook quality, 8K resolution, ultra-detailed`,

  space: (prompt, mood) =>
    `${prompt}, deep space photography, NASA quality, nebula colors, star clusters, volumetric light, cosmic scale, photorealistic, Hubble telescope style, ultra-detailed gas clouds, 8K resolution, stunning digital art`,

  fantasy: (prompt, mood) =>
    `${prompt}, epic fantasy digital art, ${mood} magical atmosphere, intricate details, cinematic lighting, volumetric fog, glowing particles, mythical grandeur, concept art quality, trending on ArtStation, 8K resolution, ultra-detailed`,

  scifi: (prompt, mood) =>
    `${prompt}, futuristic sci-fi concept art, ${mood} neon lighting, holographic elements, intricate mechanical details, cyberpunk aesthetic, cinematic composition, blade runner inspired, trending on ArtStation, 8K resolution, ultra-detailed`,

  abstract: (prompt, mood) =>
    `${prompt}, stunning abstract digital art, vibrant color palette, intricate geometric patterns, fluid dynamics, light refraction, professional composition, museum quality artwork, 8K resolution, ultra-detailed`,

  general: (prompt, mood) =>
    `${prompt}, ${mood} lighting, highly detailed, photorealistic, 8K resolution, masterpiece quality, sharp focus, professional photography, vivid colors, cinematic composition, award-winning, trending on ArtStation`,
};

function enhancePrompt(raw: string): string {
  // If already very detailed (>150 chars), just add quality boosters
  if (raw.trim().length > 150) {
    return `${raw.trim()}, masterpiece, best quality, ultra-detailed, sharp focus, 8K resolution, professional`;
  }

  const subjectType = detectSubjectType(raw);
  const mood = detectMood(raw);
  const template = ENHANCEMENT_TEMPLATES[subjectType];

  return template(raw.trim(), mood);
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getAuthUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = EnhanceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: "Invalid prompt" }, { status: 400 });
    }

    const enhancedPrompt = enhancePrompt(parsed.data.prompt);

    return NextResponse.json({ success: true, data: { enhancedPrompt } });
  } catch (error) {
    console.error("[enhance-prompt] Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to enhance prompt." },
      { status: 500 }
    );
  }
}
