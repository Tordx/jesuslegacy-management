import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function PUT(req: Request) {
  const supabase = await createClient();

  const formData = await req.formData();

  const file = formData.get("file") as File;
  const id = formData.get("id") as string;

  if (!file || !id) {
    return NextResponse.json(
      { error: "Missing file or id" },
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

  console.log("USER:", user.id);

  const fileExt = file.name.split(".").pop();
  const fileName = `${id}-${Date.now()}.${fileExt}`; // ✅ FIXED

  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from("banner")
    .upload(fileName, buffer, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: true,
    });

  if (uploadError) {
    console.error("UPLOAD ERROR:", uploadError);
    return NextResponse.json(
      { error: uploadError.message },
      { status: 500 }
    );
  }

  const { data: publicUrl } = supabase.storage
    .from("banner")
    .getPublicUrl(fileName);
  const { error: updateError } = await supabase
    .from("banner")
    .update({
      path: `banner/${fileName}`,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (updateError) {
    console.error("UPDATE ERROR:", updateError);
    return NextResponse.json(
      { error: updateError.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    path: fileName,
    url: publicUrl.publicUrl,
  });
}