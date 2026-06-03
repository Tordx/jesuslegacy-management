import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function PATCH(req: Request) {
  const supabase = await createClient();

  try {
    const formData = await req.formData();

    // 1. Extract non-file fields
    const id = formData.get("id") as string;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const activity_date = formData.get("activity_date") as string;
    const location = formData.get("location") as string;
    const path = formData.get('path') as string;
    // 2. Extract files
    const bannerFile = formData.get("banner") as File | null;
    const imageFiles = formData.getAll("images") as File[];
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    if (!id) {
      return NextResponse.json({ error: "Missing activity ID" }, { status: 400 });
    }

    const { error: activityError } = await supabase
      .from("activities")
      .update({
        title,
        description,
        activity_date,
        location,
        slug,
        path: `banner/${path}`,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (activityError) throw activityError;

    if (bannerFile && bannerFile.size > 0) {
      const bannerPath = `${bannerFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from("banner")
        .upload(bannerPath, bannerFile, {
          upsert: true,
          contentType: bannerFile.type
        });

      if (uploadError) throw uploadError;
    }

    // --- Handle Multiple Images (Storage + Activity Images Table) ---
    if (imageFiles.length > 0 && imageFiles[0].size > 0) {
      const imageRecords = [];

      for (const file of imageFiles) {
        const fileExt = file.name.split(".").pop();
        const filePath = `activities/${id}-${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: imgUploadError } = await supabase.storage
          .from("activities")
          .upload(filePath, file);

        if (imgUploadError) throw imgUploadError;

        imageRecords.push({
          activity_id: id,
          image_url: filePath,
        });
      }

      // Insert all new image links at once
      const { error: imagesTableError } = await supabase
        .from("activity_images")
        .insert(imageRecords);

      if (imagesTableError) throw imagesTableError;
    }

    return NextResponse.json({ status: true });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("PATCH Error:", error.message);
    return NextResponse.json(
      { status: false, error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}