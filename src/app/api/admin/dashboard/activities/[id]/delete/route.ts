import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { id } = await params;
  const { searchParams } = new URL(req.url);
  const channel = searchParams.get("channel");
  console.log(`Deleting from channel: ${channel} with id: ${id}`);
  if(!channel) return NextResponse.json({ status: false, message: "Channel parameter is required" }, { status: 400 });

  try {
    const { error } = await supabase
      .from(channel)
      .delete()
      .eq("id", id);

    if (error) throw error;

    return NextResponse.json({ status: true, message: "Deleted successfully" }, { status: 200 });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    return NextResponse.json({ status: false, message: err.message }, { status: 500 });
  }
}