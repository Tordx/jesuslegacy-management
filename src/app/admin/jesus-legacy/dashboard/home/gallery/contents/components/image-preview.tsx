import ModalPreview from "@/components/container/modal-preview";
import { Home } from "@/services/home";
import Image from "next/image";

type Props = {
  data: Home;
  open: boolean;
  onClose(): void;
  onDelete(): void;
};

const ImagePreview = ({ data, open, onClose, onDelete }: Props) => {
  if (!open) return null;

  return (
    <ModalPreview onClose={onClose}>
      <div className="relative w-3/4 max-h-[90vh] overflow-y-auto bg-black p-4 rounded-md shadow-md">
        <div className="text-4xl text-amber-100 font-bold p-8">GALLERY</div>
        <div className="flex flex-row gap-4 -translate-x-10">
          {Array.from({ length: 5 }).map((_, index) => {
            if (index === 1) {
              return (
                <div
                  key={index}
                  className=" w-full h-125 rounded justify-center items-center flex duration-500 hover:-translate-y-10"
                >
                  <div className="relative w-75 h-full overflow-hidden rounded-lg">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL}/${data.path}`}
                      alt=""
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
              );
            }
            return (
              <div
                key={index}
                className=" w-full h-125 rounded justify-center items-center flex"
              >
                <div className="relative w-75 h-full overflow-hidden rounded-lg bg-gray-50/10"></div>
              </div>
            );
          })}
        </div>

        <div className="w-full flex justify-end items-end pt-6 gap-4">
          <button
            onClick={onDelete}
            className="px-4 py-2 bg-red-500 rounded hover:bg-red-300 text-white cursor-pointer"
          >
            Delete
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalPreview>
  );
};

export default ImagePreview;
