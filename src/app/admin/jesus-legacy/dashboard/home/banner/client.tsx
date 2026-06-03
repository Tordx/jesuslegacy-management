"use client";

import { useState } from "react";
import HomeServices, { Banner } from "@/services/home";
import SingleImageUploader from "@/components/upload/single-uploader";
import DashboardHeader from "@/components/layouts/dashboard-header";
type Props = {
  item: Banner;
};

const HomeBannerClient = ({ item }: Props) => {
  const [image, setImage] = useState(item?.path);
  const [imagePreview, setImagePreview] = useState("");

  const handleUpload = async (file: File) => {
    const preview = URL.createObjectURL(file);
    setImage(preview);
    setImagePreview(preview);
    try {
      const res = await HomeServices.updateBanner(item, file);

      setImage(res.path);
    } catch (err) {
      console.error(err);

      setImage(item.path);
    }
  };

  return (
      <div className="w-full flex flex-col">
      <div className="flex flex-row items-center justify-center pb-4">
        <DashboardHeader title={"Home Banner"} />
      </div>
      <SingleImageUploader
        imageUrl={
          imagePreview.startsWith("blob:")
            ? imagePreview
            : `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}${image}`
        }
        onFileSelect={handleUpload}
        title="Home banner image"
        className="flex-col"
      />
    </div>
  );
};

export default HomeBannerClient;
