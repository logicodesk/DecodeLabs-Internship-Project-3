import { NextRequest, NextResponse } from "next/server";
import { getAuthUserId } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

const FavoriteSchema = z.object({
  id: z.string().min(1),
  favorite: z.boolean(),
});

export async function POST(req: NextRequest) {
  try {
    const userId = await getAuthUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = FavoriteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: "Invalid body" }, { status: 400 });
    }

    const { id, favorite } = parsed.data;

    // Validate ownership
    const { data: generation, error: fetchError } = await supabase
      .from("generations")
      .select("id")
      .eq("id", id)
      .eq("user_id", userId)
      .single();

    if (fetchError || !generation) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }

    // Update favorite
    const { data: updated, error: updateError } = await supabase
      .from("generations")
      .update({ favorite })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: { favorite: updated.favorite } });
  } catch (error) {
    console.error("[favorite] Error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}
