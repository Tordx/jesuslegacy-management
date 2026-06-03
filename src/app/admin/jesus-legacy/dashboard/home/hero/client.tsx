"use client";

import { useState } from "react";
import HomeServices, {  BannerProps } from "@/services/home";
import SingleImageUploader from "@/components/upload/single-uploader";
import DashboardHeader from "@/components/layouts/dashboard-header";
import Quote from "./sections/quote";
import { notify } from "@/lib/notify";

const HomeHeroClient = ({ data }: BannerProps) => {
  const [image, setImage] = useState(data.banner[0].path);
  const [quote, setQuote] = useState(data.quote[0].text);
  const [imagePreview, setImagePreview] = useState("");
  const handleUpload = async (file: File) => {
    const preview = URL.createObjectURL(file);
    setImage(preview);
    setImagePreview(preview);
    try {
      const res = await HomeServices.updateBanner(data.banner[0], file);
      setImage(res.path);
    } catch (err) {
      console.error(err);

      setImage(data.banner[0].path);
    }
  };

  const handleSaveQuote = async () => {
    try {
      const res = await HomeServices.updateQuote(data.quote[0].id, quote);
      if(res.success) {
        notify.success("Quote updated successfully", "success");
      }
    } catch (err) {
      console.error(err);
      setQuote(data.quote[0].text);
      notify.error("Failed to update quote", "error");
    }
  }

  return (
      <div className="w-full flex flex-col gap-4">
      <div className="flex flex-row items-center justify-center pb-4">
        <DashboardHeader title={"Home Hero Banner"} />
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
      <Quote quote={quote} setQuote={setQuote} onSave={handleSaveQuote} />
    </div>
  );
};

export default HomeHeroClient;
