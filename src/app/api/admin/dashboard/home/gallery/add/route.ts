import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const body = await req.json();
  const { title, html } = body;

  if (!title || !html) {
    return NextResponse.json(
      { status: false, message: "Missing title or html" },
      { status: 400 }
    );
  }

  // Get authenticated admin user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { status: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { data, error } = await supabase
    .from("articles")
    .insert({
      title,
      html,
      visit_count: 0,
      created_by: user.id,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { status: false, message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ status: true, data }, { status: 201 });
}