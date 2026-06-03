import HideIcon from "@/components/icons/hide-icon";
import Button from "@/components/molecules/buttons";
import RichTextEditor from "@/components/rich-text-editor";
import { Articles } from "@/services/articles";
import { ChangeEvent, ChangeEventHandler, Key } from "react";

type Props = {
  onSubmit(e: string): void;
  data: Articles;
  reference: boolean;
  setData(e: Articles): void;
  isAdd: string;
  open: boolean;
  onClose(): void;
};

const ArticleEditor = ({
  onSubmit,
  data,
  reference,
  setData,
  isAdd,
  open,
  onClose,
}: Props) => {
  if (!open) return null;

  const handleInput = (key: keyof typeof data, value: string) => {
    setData({ ...data, [key]: value });
  };
  return (
    <div className="fixed inset-0 z-2 flex items-center justify-center">
      {" "}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-md backdrop-saturate-150"
        onClick={onClose}
      />
      <div className="relative w-3/4  bg-white p-4 rounded-md shadow-md">
        <div className="pb-4 pt-2 flex w-full flex-row justify-between">
          <input
            className="font-bold text-2xl capitalize"
            value={data.title}
            placeholder="Input title"
            onChange={(e) => handleInput("title", e.target.value)}
          />
          <button onClick={onClose} className="active:scale-95 cursor-pointer">
            <HideIcon />
          </button>
        </div>
        <RichTextEditor
          value={data.html}
          onChange={(e) => handleInput("html", e)}
        />
        <div className="w-full flex justify-end items-end pt-6">
          <div className="flex flex-row gap-4">
            <Button
              onClick={() => onSubmit("delete")}
              variant="deletion"
              disabled={data.id === 0}
            >
              Delete
            </Button>
            <Button onClick={() => onSubmit("preview")} variant="alternative">
              Preview
            </Button>
            <Button onClick={() => onSubmit(isAdd)} disabled={reference}>
              {isAdd}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleEditor;
