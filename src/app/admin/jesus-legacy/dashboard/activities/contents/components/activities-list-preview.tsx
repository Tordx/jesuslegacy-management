import ModalPreview from "@/components/container/modal-preview";
import Button from "@/components/molecules/buttons";
import { Activities } from "@/services/activities";
import Image from "next/image";
import React from "react";

type Props = {
  data: Activities[];
  open: boolean;
  onClose(): void;
};

const ActivityListPreview = (props: Props) => {
  const { data, open, onClose } = props;

  if (!open) return null;

  return (
    <ModalPreview onClose={onClose}>
      <div className="relative w-3/4 h-[90vh] flex flex-col rounded-md shadow-md overflow-scroll bg-black">
        <section
          id="Activities"
          className="w-full px-6 md:px-20 p-10 bg-neutral-950 flex flex-col items-center gap-10"
        >
          {/* Section Header */}
          <div className="text-xl md:text-4xl text-amber-100 font-bold text-start w-full uppercase">
            Activities
            <div className="text-start flex flex-col w-full"></div>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[140px] gap-2 w-full max-w-7xl">
            {data.map((activity, index) => {
              const spanPattern = [
                "row-span-2", // 1
                "row-span-3", // 2
                "row-span-4", // 3
                "row-span-6", // 5
              ];

              const span = spanPattern[index % spanPattern.length];

              return (
                <button
                  key={activity.id}
                  className={`group relative overflow-hidden shadow-md ${span} cursor-pointer rounded-lg`}
                  onClick={() => {}}
                >
                  {/* Image */}
                  <div className="relative w-full h-full">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}${activity.path}`}
                      alt={activity.title}
                      onError={(e) => {
                        e.currentTarget.src = "/assets/fallback.jpg";
                      }}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      unoptimized
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors duration-300" />

                  {/* Content (Hover only) */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5 text-white text-left">
                    {/* Title */}
                    <div className="transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <h3 className="text-xl font-semibold">
                        {activity.title}
                      </h3>
                    </div>

                    {/* Description */}
                    {activity.description && (
                      <div className="transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                        <p className="text-sm text-white/90 line-clamp-2">
                          {activity.description}
                        </p>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
        <div className="sticky bottom-0 left-0 w-full flex justify-end gap-4 p-4 z-20 backdrop-blur-md bg-black/40">
          <Button variant="alternative" onClick={onClose}>Close</Button>
        </div>
      </div>
    </ModalPreview>
  );
};

export default ActivityListPreview;
