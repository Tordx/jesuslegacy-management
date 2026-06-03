import ModalPreview from "@/components/container/modal-preview";
import HideIcon from "@/components/icons/hide-icon";
import { Articles } from "@/services/articles";

type Props = {
  data: Articles;
  open: boolean;
  onClose(): void;
};

const ArticlePreview = ({ data, open, onClose }: Props) => {
  if (!open) return null;

  return (
    <ModalPreview onClose={onClose}>
      <div className="relative w-3/4 max-h-[90vh] overflow-y-auto bg-white p-4 rounded-md shadow-md">
        {/* Header */}
        <div className="pb-4 pt-2 flex w-full flex-row justify-between items-center">
          <h2 className="font-bold text-2xl capitalize">{data.title}</h2>
          <button onClick={onClose} className="active:scale-95 cursor-pointer">
            <HideIcon />
          </button>
        </div>

        {/* HTML Preview */}
        <div
          className="prose max-w-full"
          dangerouslySetInnerHTML={{ __html: data.html }}
        />

        {/* Footer */}
        <div className="w-full flex justify-end items-end pt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </ModalPreview>
  );
};

export default ArticlePreview;
