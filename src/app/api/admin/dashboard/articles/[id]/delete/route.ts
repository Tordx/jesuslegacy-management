import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function DELETE(
  context: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { id } = await context.params;

  if (Number.isNaN(id)) {
    return NextResponse.json(
      { status: false, message: "Invalid article ID" },
      { status: 400 }
    );
  }

  const { error } = await supabase.from("articles").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ status: false, message: error.message, id: id }, { status: 500 });
  }

  return NextResponse.json({ status: true, message: "Article deleted" }, { status: 200 });
}