import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { id } = await context.params;
  const body = await req.json();
  const { title, html } = body;

  if (!title && !html) {
    return NextResponse.json(
      { status: false, message: "Nothing to update" },
      { status: 400 }
    );
  }

  // Get authenticated user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { status: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const updateData: any = {
    updated_by: user.id,
  };

  if (title) updateData.title = title;
  if (html) updateData.html = html;

  const { data, error } = await supabase
    .from("articles")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { status: false, message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ status: true, data }, { status: 200 });
}