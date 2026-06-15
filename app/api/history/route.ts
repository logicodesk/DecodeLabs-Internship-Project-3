import { NextRequest, NextResponse } from "next/server";
import { getAuthUserId } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  try {
    const userId = await getAuthUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const pageSize = Math.min(50, parseInt(searchParams.get("pageSize") ?? "20"));
    const search = searchParams.get("search") ?? "";
    const favoritesOnly = searchParams.get("favoritesOnly") === "true";
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const sortBy = searchParams.get("sortBy") ?? "created_at";
    const sortOrder = (searchParams.get("sortOrder") ?? "desc") as "asc" | "desc";

    let query = supabase
      .from("generations")
      .select("*", { count: "exact" })
      .eq("user_id", userId);

    if (search) {
      query = query.or(`prompt.ilike.%${search}%,enhanced_prompt.ilike.%${search}%`);
    }

    if (favoritesOnly) {
      query = query.eq("favorite", true);
    }

    if (dateFrom) {
      query = query.gte("created_at", new Date(dateFrom).toISOString());
    }

    if (dateTo) {
      query = query.lte("created_at", new Date(dateTo + "T23:59:59Z").toISOString());
    }

    // Sort column mapping
    const sortColumn = sortBy === "createdAt" ? "created_at" : "created_at";

    query = query
      .order(sortColumn, { ascending: sortOrder === "asc" })
      .range((page - 1) * pageSize, page * pageSize - 1);

    const { data, count, error } = await query;

    if (error) {
      console.error("Supabase history error:", error);
      return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
    }

    // Map snake_case to camelCase
    const mappedGenerations = (data || []).map((g) => ({
      ...g,
      userId: g.user_id,
      enhancedPrompt: g.enhanced_prompt,
      imageUrls: g.image_urls,
      aspectRatio: g.aspect_ratio,
      createdAt: g.created_at,
      updatedAt: g.updated_at,
    }));

    return NextResponse.json({
      success: true,
      data: {
        generations: mappedGenerations,
        total: count || 0,
        page,
        pageSize,
        hasMore: page * pageSize < (count || 0),
      },
    });
  } catch (error) {
    console.error("[history] Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch history" },
      { status: 500 }
    );
  }
}
