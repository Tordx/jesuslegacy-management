"use client";

import { useEffect, useRef, useState } from "react";
import ModalPreview from "@/components/container/modal-preview";
import { Activities } from "@/services/activities";
import Image from "next/image";
import Button from "@/components/molecules/buttons";

type Props = {
  open: boolean;
  onClose(): void;
  onCreate(data: Activities): void;
  onFileSelect(file: File): void;
};

const EMPTY_FORM: Activities = {
  id: "",
  title: "",
  slug: "",
  description: "",
  created_at: "",
  created_by: 0,
  updated_at: "",
  location: "",
  activity_date: "",
  path: "",
};

const ActivitiesCreate = ({ open, onClose, onCreate, onFileSelect }: Props) => {
  const [form, setForm] = useState<Activities>(EMPTY_FORM);
  const [animated, setAnimated] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ✅ Reset form on open
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(EMPTY_FORM);
      setAnimated(true);
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (key: keyof Activities, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleCreate = () => {
    onCreate(form);
  };

  const handleFile = (file: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    onFileSelect(file);
    setTempImage(URL.createObjectURL(file));
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  // ✅ Validation instead of dirty check
  const isValid =
    form.title.trim() !== "" &&
    form.description.trim() !== "" &&
    tempImage !== "";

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
            src={tempImage || "/assets/fallback.jpg"}
            fill
            alt=""
            className="object-cover"
            onLoad={() => setAnimated(false)}
            unoptimized
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50 z-10" />

          {/* Upload hint */}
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
              placeholder="Ministry Name"
              className="text-5xl font-semibold bg-transparent outline-none border-b border-transparent focus:border-white"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />

            <input
              placeholder="Description"
              className="text-2xl font-medium bg-transparent outline-none mt-2 border-b border-transparent focus:border-white"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />

            <div
              className="mt-6 w-fit border-2 border-white px-4 py-2 font-semibold text-xl uppercase"
              onClick={(e) => e.stopPropagation()}
            >
              {`Join ${form.title || "..."}`}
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
          <Button onClick={handleCreate} disabled={!isValid}>
            Create
          </Button>

          <Button
            onClick={() => {
              onClose();
              setTempImage("");
            }}
            variant="alternative"
          >
            Cancel
          </Button>
        </div>
      </div>
    </ModalPreview>
  );
};

export default ActivitiesCreate;
