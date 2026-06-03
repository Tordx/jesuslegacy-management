// menu-bar-state.ts
import type { Editor } from '@tiptap/core'

export function menuBarStateSelector(editor: Editor | null) {
  if (!editor) return null

  return {
    // Marks
    isBold: editor.isActive('bold'),
    canBold: editor.can().chain().toggleBold().run(),
    isItalic: editor.isActive('italic'),
    canItalic: editor.can().chain().toggleItalic().run(),

    // Headings
    isHeading1: editor.isActive('heading', { level: 1 }),
    isHeading2: editor.isActive('heading', { level: 2 }),
    isHeading3: editor.isActive('heading', { level: 3 }),

    // Lists
    isBulletList: editor.isActive('bulletList'),
    isOrderedList: editor.isActive('orderedList'),

    // Links
    isLink: editor.isActive('link'),
    canSetLink: editor.can().chain().setLink({ href: '' }).run(),

    // Images
    canInsertImage: editor.can().chain().setImage({ src: '' }).run(),

    // Other
    canUndo: editor.can().chain().undo().run(),
    canRedo: editor.can().chain().redo().run(),
  }
}

export type MenuBarState = ReturnType<typeof menuBarStateSelector>