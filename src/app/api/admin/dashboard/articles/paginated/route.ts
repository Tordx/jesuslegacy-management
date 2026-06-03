import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") || 1);

  // Step 1: Get total rows
  const { count: totalCount, error: countError } = await supabase
    .from("gallery_images")
    .select("id", { count: "exact", head: true });

  if (countError) {
    return NextResponse.json(
      { status: false, message: countError.message },
      { status: 500 }
    );
  }

  const limit = 10;
  const totalPages = Math.ceil((totalCount ?? 0) / limit);
  const safePage = Math.min(Math.max(page, 1), totalPages || 1);

  const from = (safePage - 1) * limit;
  const to = from + limit - 1;

  // Step 2: Fetch paginated data
  const { data, error } = await supabase
    .from("gallery_images")
    .select(`*`)
    .range(from, to)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  if (error) {
    return NextResponse.json(
      { status: false, message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    status: true,
    data: data ?? [],
    meta: {
      total: totalCount,
      totalPages,
      page: safePage,
    },
  });
}