"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { menuBarStateSelector, type MenuBarState } from "./menu-bar-state";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { FontSize, TextStyle } from "@tiptap/extension-text-style";
import React, { useEffect } from "react";
import {
  BoldIcon,
  BulletIcon,
  H2Icon,
  ImageIcon,
  ItalicIcon,
  LinkIcon,
  NumberedIcon,
} from "../icons/rich-text-icons";
import Link from "@tiptap/extension-link";
import FontSizeSelector from "./font-size-selector";

type Props = {
  value: string;
  onChange: (content: string) => void;
  uploadImage?: (file: File) => Promise<string>; // optional image upload handler
};

export default function RichTextEditor({
  value,
  onChange,
  uploadImage,
}: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: false }),
      Link.configure({
        openOnClick: true,
        HTMLAttributes: {
          class: "text-blue-600 underline hover:text-blue-800 cursor-pointer",
        },
      }),
      Image,
      TextStyle,
      FontSize,
    ].filter(Boolean),
    content: value,
    editorProps: {
      attributes: {
        class: "prose prose-lg max-w-none focus:outline-none min-h-[250px] p-2",
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });
  const [state, setState] = React.useState<MenuBarState | null>(
    editor ? menuBarStateSelector(editor) : null,
  );

  useEffect(() => {
    if (!editor) return;

    // Update state whenever editor changes
    const updateState = () => setState(menuBarStateSelector(editor));

    editor.on("update", updateState);
    editor.on("selectionUpdate", updateState);

    return () => {
      editor.off("update", updateState);
      editor.off("selectionUpdate", updateState);
    };
  }, [editor]);

  // Sync external value changes
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!uploadImage) {
      alert("No upload handler provided");
      return;
    }

    const url = await uploadImage(file);
    editor.chain().focus().setImage({ src: url }).run();
  };

  const setLink = () => {
    if (!editor) return;

    if (editor.isActive("link")) {
      // Remove link if selection already has one
      editor.chain().focus().unsetLink().run();
    } else {
      // Ask for URL and set it
      const url = prompt("Enter URL");
      if (!url) return;
      editor.chain().focus().setLink({ href: url }).run();
    }
  };
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4 h-1/3 max-h-1/3">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 mb-4 border-b pb-3">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`${state?.isBold ? "bg-gray-100" : ""} px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition active:scale-105 cursor-pointer`}
        >
          <BoldIcon />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`${state?.isItalic ? "bg-gray-100" : ""}  px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition active:scale-105 cursor-pointer`}
        >
          <ItalicIcon />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={`${state?.isHeading2 ? "bg-gray-100" : ""} px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition active:scale-105 cursor-pointer`}
        >
          <H2Icon />
        </button>
        <FontSizeSelector
          options={[
            { label: "Small", value: "12px" },
            { label: "Medium", value: "16px" },
            { label: "Large", value: "24px" },
            { label: "XL", value: "32px" },
          ]}
          onSelect={(size) => editor.chain().focus().setFontSize(size).run()}
        />
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`${state?.isBulletList ? "bg-gray-100" : ""} px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition active:scale-105 cursor-pointer`}
        >
          <BulletIcon />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`${state?.isOrderedList ? "bg-gray-100" : ""} px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition active:scale-105 cursor-pointer`}
        >
          <NumberedIcon />
        </button>
        <button
          onClick={setLink}
          className={`${state?.isLink ? "bg-gray-100" : ""} px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition active:scale-105 cursor-pointer`}
        >
          <LinkIcon />
        </button>
        <label className="px-3 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 transition cursor-pointer">
          <ImageIcon />
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageUpload}
          />
        </label>
      </div>
      <div className="h-125 overflow-y-auto">
        <EditorContent
          editor={editor}
          style={{
            maxHeight: 250!,
          }}
          className="editor-content max-w-none focus:outline-none h-full p-2"
        />
      </div>
    </div>
  );
}
