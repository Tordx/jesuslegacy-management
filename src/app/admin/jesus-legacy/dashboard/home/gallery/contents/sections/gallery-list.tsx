"use client";

import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";

import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

import PaginationFooter from "@/components/molecules/table/pagination-footer";
import SortableItem from "../components/sortable-item";
import { Home } from "@/services/home";
import api from "@/lib/axios";
import { useEffect, useState } from "react";

type GalleryListProps = {
  data: Home[];
  page: number;
  totalPages: number;
  onPageChange(e: number): void;
  onClick(data: Home): void;
};

const GalleryList = ({
  data,
  page,
  totalPages,
  onPageChange,
  onClick,
}: GalleryListProps) => {
  const [items, setItems] = useState<Home[]>(data);

  // Sync when server data changes (pagination/refetch)
  useEffect(() => {
    setItems(data);
  }, [data]);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);

    const newData = arrayMove(items, oldIndex, newIndex);

    setItems(newData);

    const updated = newData.map((item, index) => ({
      id: item.id,
      position: index + 1,
    }));

    try {
      await api.post("admin/dashboard/home/update-position", updated);
    } catch (error) {
      console.log(error)
      setItems(items);
    }
  };

  return (
    <div className="py-4">
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={items.map((i) => i.id!)}
          strategy={rectSortingStrategy}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <SortableItem
                key={item.id}
                id={item.id!}
                item={item}
                onClick={onClick}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <PaginationFooter
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default GalleryList;
