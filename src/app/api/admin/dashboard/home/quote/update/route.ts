import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function PUT(req: Request) {
  const supabase = await createClient();

  const body = await req.json();
  const {id, text} = body;

  if (!text || !id) {
    return NextResponse.json(
      { error: "Missing text or id" },
      { status: 400 }
    );
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
  const { error } = await supabase
    .from("quote")
    .update({
      updated_at: new Date().toISOString(),
      text,
    })
    .eq("id", id);

  if (error) {
    console.error("UPDATE ERROR:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
  });
}