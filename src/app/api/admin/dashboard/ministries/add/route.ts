import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const body = await req.json();

  try {
    const { data, error } = await supabase
      .from("products")
      .insert(body)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ status: true, data }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ status: false, message: err.message }, { status: 500 });
  }
}