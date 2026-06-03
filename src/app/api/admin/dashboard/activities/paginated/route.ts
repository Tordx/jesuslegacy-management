import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") || 1);
  const limit = 10; // items per page

  const { count: totalCount, error: countError } = await supabase
    .from("activities")
    .select("id", { count: "exact", head: true });

  if (countError) {
    return NextResponse.json({ status: false, message: countError.message }, { status: 500 });
  }

  const totalPages = Math.ceil((totalCount ?? 0) / limit);
  const safePage = Math.min(Math.max(page, 1), totalPages || 1);

  const from = (safePage - 1) * limit;
  const to = from + limit - 1;
  console.log({ page, from, to });
  const { data, error } = await supabase
    .from("activities")
    .select(`*`)
    .order("id", { ascending: false })
    .range(from, to)

  if (error) {
    console.error(error);
    return NextResponse.json({ status: false, message: error.message }, { status: 500 });
  }

  // Step 4: Return response
  return NextResponse.json({
    status: true,
    data: data,
    meta: {
      total: totalCount,
      totalPages,
      page: safePage,
    },
  }, { status: 200 });
}