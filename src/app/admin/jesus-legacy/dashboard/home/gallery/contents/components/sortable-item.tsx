"use client";

import DragIcon from "@/components/icons/drag-icon";
import { Home } from "@/services/home";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";

const SortableItem = ({
  id,
  item,
  onClick,
}: {
  id: string;
  item: Home;
  onClick: (item: Home) => void;
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <button
      ref={setNodeRef}
      style={style}
      onClick={() => onClick(item)}
      className="group border rounded-lg overflow-hidden relative cursor-pointer active:scale-105"
    >
      <div className="relative w-full aspect-square bg-gray-100">
        <Image
          src={`${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}/${item.path}`}
          alt=""
          fill
          className="object-cover"
          unoptimized
        />

        {/* 🔥 Hover tint overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:backdrop-blur-md">
    <span className="text-white text-lg font-medium">
      View
    </span>
  </div>
      </div>

      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="p-2 bg-black/50 text-white text-xs cursor-grab active:cursor-grabbing absolute top-0 right-0 rounded-bl-md"
      >
        <DragIcon />
      </div>
    </button>
  );
};

export default SortableItem;
