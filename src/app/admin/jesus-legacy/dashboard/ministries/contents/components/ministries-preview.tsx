"use client";

import { useEffect, useRef, useState } from "react";
import ModalPreview from "@/components/container/modal-preview";
import { Ministries } from "@/services/ministries";
import Image from "next/image";
import Button from "@/components/molecules/buttons";

type Props = {
  data: Ministries;
  open: boolean;
  onClose(): void;
  onSave(updated: Ministries): void;
  onFileSelect(file: File): void;
};

const MinistriesPreview = ({
  data,
  open,
  onClose,
  onSave,
  onFileSelect,
}: Props) => {
  const [form, setForm] = useState<Ministries>(data);
  const [animated, setAnimated] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ✅ Sync form when data changes OR modal opens
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(data);
      setAnimated(true);
    }
  }, [data, open]);

  if (!open) return null;

  const handleChange = (key: keyof Ministries, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(form);
  };

  const handleFile = (file: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    onFileSelect(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const isDirty =
    form.name !== data.name ||
    form.description !== data.description ||
    form.path !== data.path;

  return (
    <ModalPreview onClose={onClose}>
      <div className="relative w-3/4 h-[90vh] flex flex-col rounded-md shadow-md overflow-hidden bg-black">
        {/* IMAGE SECTION */}
        <div
          className={`group relative flex-1 w-full overflow-hidden transition cursor-pointer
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
            src={`${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}${form.path}`}
            fill
            alt=""
            className="object-cover"
            onError={(e) => {
              e.currentTarget.src = "/assets/fallback.jpg";
            }}
            onLoad={() => setAnimated(false)}
            unoptimized
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50 z-10" />

          {/* 🔥 Upload hint overlay */}
          <div
            className={`absolute inset-0 z-20 flex items-center justify-center transition
      ${isDragging ? "bg-black/60 opacity-100" : "opacity-0 group-hover:opacity-100"}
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
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onClick={(e) => e.stopPropagation()} // ✅ FIX
            />

            <input
              className="text-2xl font-medium bg-transparent outline-none mt-2 border-b border-transparent focus:border-white"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              onClick={(e) => e.stopPropagation()} // ✅ FIX
            />

            <div
              className="mt-6 w-fit border-2 border-white px-4 py-2 font-semibold text-xl uppercase cursor-pointer hover:scale-105 active:scale-100 transition"
              onClick={(e) => e.stopPropagation()} // ✅ FIX (just in case)
            >
              {`Join ${form.name}`}
            </div>
          </div>

          {/* Hidden file input */}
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

export default MinistriesPreview;
