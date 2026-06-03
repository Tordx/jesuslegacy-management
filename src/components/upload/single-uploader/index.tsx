"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

type Props = {
  imageUrl?: string;
  onFileSelect: (file: File) => void;
  title?: string;
  className?: string;
};

const SingleImageUploader = ({
  imageUrl,
  onFileSelect,
  title,
  className,
}: Props) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    onFileSelect(file);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      onClick={() => document.getElementById("file-input")?.click()}
      className={`${className} relative w-full h-125 border rounded-lg overflow-hidden cursor-pointer group`}
    >
      {/* IMAGE */}
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt="banner"
          fill
          className="object-cover "
          unoptimized
          onError={(e) => {
            e.currentTarget.src = '/assets/fallback.jpg'
          }}
        />
      ) : (
        <div className="flex items-center justify-center h-full text-sm text-gray-400 bg-gray-100">
          No image
        </div>
      )}

      {/* OVERLAY */}
      <div
        className={`absolute inset-0 flex items-center justify-center text-center transition
        ${isDragging ? "bg-black/50 backdrop-blur-sm opacity-100" : "opacity-0 group-hover:opacity-100 bg-black/40 backdrop-blur-sm"}`}
      >
        <div className="text-white space-y-1 px-4">
          <p className="text-sm font-medium">
            Drag & drop image here
          </p>
          <p className="text-xs opacity-80">
            or click to replace
          </p>

          {title && (
            <p className="text-xs opacity-60 mt-2">
              {title}
            </p>
          )}
        </div>
      </div>

      {/* INPUT */}
      <input
        id="file-input"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
};

export default SingleImageUploader;