"use client";

import { useEffect, useRef, useState } from "react";
import ModalPreview from "@/components/container/modal-preview";
import { Activities, ActivityImages } from "@/services/activities";
import Image from "next/image";
import Button from "@/components/molecules/buttons";

type Props = {
  data: Activities;
  open: boolean;
  onClose(): void;
  onSave(updated: Activities): void;
  onBannerSelect(file: File): void;
  onMultipleImageSelect(files: File[] | null): void;
  onDelete(e: ActivityImages): void;
  images: ActivityImages[];
  imagesLoading: boolean;
};

type UploadedImage = ActivityImages;

type TempImage = {
  id: string;
  preview: string;
  isTemp: true;
};

type ImageItem = UploadedImage | TempImage;

const ActivitiesPreview = ({
  data,
  open,
  onClose,
  onSave,
  onBannerSelect,
  onMultipleImageSelect,
  onDelete,
  images,
  imagesLoading,
}: Props) => {
  const [form, setForm] = useState<Activities>(data);
  const [animated, setAnimated] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [banner, setBanner] = useState<File | null>(null);
  const [imageList, setImageList] = useState<ImageItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setImageList(images); // sync from server
  }, [images]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(data);
    setAnimated(true);
  }, [data]);

  if (!open) return null;

  const handleChange = (key: keyof Activities, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(form);
  };

  const handleFile = (file: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    onBannerSelect(file);
    setBanner(file);
    setForm((prev) => ({ ...prev, path: file.name }));
  };

  const handleMultipleFiles = (files: FileList | null) => {
    if (!files) return;

    const validFiles = Array.from(files).filter((file) =>
      file.type.startsWith("image/"),
    );

    if (validFiles.length > 0) {
      // create temporary previews
      const tempImages: TempImage[] = validFiles.map((file, index) => ({
        id: `temp-${Date.now()}-${index}`,
        activity_id: form.id, // or 0
        image_url: "",
        caption: "",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        preview: URL.createObjectURL(file),
        isTemp: true,
      }));
      // update UI immediately
      setImageList((prev) => [...prev, ...tempImages]);

      // send to backend
      onMultipleImageSelect(validFiles);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const isDirty = JSON.stringify(form) !== JSON.stringify(data) || imageList > images;

  const isTempImage = (img: ImageItem): img is TempImage => {
    return (img as TempImage).preview !== undefined;
  };
  return (
    <ModalPreview onClose={onClose}>
      <div className="relative w-3/4 h-[90vh] flex flex-col rounded-md shadow-md overflow-hidden bg-black">
        {/* IMAGE SECTION */}
        <div
          className={`group/main relative flex-1 w-full overflow-hidden transition cursor-pointer
    ${animated ? "animate-pulse" : ""}
    ${isDragging ? "ring-4 ring-blue-400" : ""}
  `}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <Image
            src={
              banner
                ? URL.createObjectURL(banner)
                : `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}${form.path}`
            }
            fill
            alt=""
            className="object-cover"
            onError={(e) => {
              e.currentTarget.src = "/assets/fallback.jpg";
            }}
            onLoad={() => setAnimated(false)}
            unoptimized
          />

          <div className="absolute inset-0 bg-black/50 z-10" />

          <div
            className={`absolute inset-0 z-20 flex items-center justify-center transition
      ${isDragging ? "bg-black/60 opacity-100" : "opacity-0 group-hover/main:opacity-100"}
    `}
          >
            <span className="absolute top-10 text-white text-lg font-semibold border border-white px-4 py-2 rounded">
              {isDragging ? "Drop image here" : "Click or drag to upload"}
            </span>
          </div>

          {/* Content */}
          <div className="relative z-30 flex flex-col justify-center h-full px-10 text-white">
            <input
              className="text-5xl font-semibold bg-transparent outline-none border-b border-transparent focus:border-white"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              onClick={(e) => e.stopPropagation()} // ✅ FIX
            />

            <input
              className="text-2xl font-medium bg-transparent outline-none mt-2 border-b border-transparent focus:border-white"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              onClick={(e) => e.stopPropagation()} // ✅ FIX
            />
            <input
              className="text-xl font-medium bg-transparent outline-none mt-2 border-b border-transparent focus:border-white"
              value={form.location}
              onChange={(e) => handleChange("location", e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
            <input
              type="date"
              className="w-35 text-xl font-medium bg-transparent outline-none mt-2 border-b border-transparent focus:border-white text-white scheme-dark"
              value={form.activity_date}
              onChange={(e) => handleChange("activity_date", e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <div
            className="cursor-default absolute bottom-0 left-0 w-full z-40 px-6 py-4 bg-black/40 backdrop-blur-md flex items-center gap-4"
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={(e) => e.stopPropagation()}
            onMouseMove={(e) => e.stopPropagation()}
          >
            {/* LEFT: MULTI UPLOAD */}
            <label className="cursor-pointer border border-white/40 text-white px-4 py-2 rounded hover:bg-white/10 transition text-sm whitespace-nowrap">
              + Upload
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleMultipleFiles(e.target.files)}
              />
            </label>

            {/* RIGHT: IMAGE LIST */}
            <div className="flex gap-3 overflow-x-auto flex-1">
              {imagesLoading ? (
                <span className="flex text-white/50 text-sm p-12 self-center">
                  Loading images...
                </span>
              ) : imageList.length === 0 ? (
                <span className="text-white/50 text-sm h-24">
                  No images yet
                </span>
              ) : (
                imageList.map((img, index) => (
                  <div
                    key={index}
                    className="relative w-24 h-24 shrink-0 rounded overflow-hidden group/thumb"
                  >
                    <Image
                      src={
                        isTempImage(img)
                          ? img.preview
                          : `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}${img.image_url}`
                      }
                      alt=""
                      fill
                      className="object-cover transition-transform duration-300 group-hover/thumb:scale-110"
                      unoptimized
                    />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 opacity-0 group-hover/thumb:opacity-100 transition flex items-center justify-center">
                      <button
                        className="cursor-pointer text-xs text-white border border-white px-2 py-1 rounded hover:bg-red-500 hover:border-red-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          if ("isTemp" in img) {
                            setImageList((prev) =>
                              prev.filter((i) => i !== img),
                            );
                          } else {
                            onDelete(img);
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* ACTION BAR */}
        <div className="w-full flex justify-end gap-4 p-4 z-20 backdrop-blur-md bg-black/40">
          <Button onClick={handleSave} disabled={!isDirty}>
            Save
          </Button>

          <Button variant="deletion" onClick={() => console.log("delete")}>
            Delete
          </Button>

          <Button onClick={onClose} variant="alternative">
            Close
          </Button>
        </div>
      </div>
    </ModalPreview>
  );
};

export default ActivitiesPreview;
