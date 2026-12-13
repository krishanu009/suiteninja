"use client";

import { TextStyleKit } from "@tiptap/extension-text-style";
import { Placeholder } from "@tiptap/extension-placeholder";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { useEffect, useState } from "react";
import { fromHeadingHtml, toEditorHtml } from "@/lib/editor-html";

export function RichTextField({
  label,
  value,
  kind,
  onChange,
  onActivate,
  onDeactivate,
}: {
  label: string;
  value: string;
  kind: "text" | "heading";
  onChange: (value: string) => void;
  onActivate: (editor: Editor) => void;
  onDeactivate: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
        horizontalRule: kind === "text" ? {} : false,
        blockquote: kind === "text" ? {} : false,
        bulletList: kind === "text" ? {} : false,
        orderedList: kind === "text" ? {} : false,
        trailingNode: false,
        link: { openOnClick: false, autolink: true },
      }),
      TextStyleKit,
      Placeholder.configure({ placeholder: kind === "heading" ? "Section title" : "Write…" }),
    ],
    content: toEditorHtml(value, kind),
    editorProps: {
      attributes: {
        class: kind === "heading" ? "notebook-prose notebook-prose-heading" : "notebook-prose",
        "aria-label": label,
      },
    },
    onFocus: ({ editor: current }) => onActivate(current),
    onBlur: () => onDeactivate(),
    onUpdate: ({ editor: current }) => {
      if (!current.isFocused) return;
      const html = current.getHTML();
      onChange(kind === "heading" ? fromHeadingHtml(html) : html);
    },
  });

  return (
    <div className={kind === "heading" ? "notebook-editor notebook-editor-heading" : "notebook-editor"} onMouseDown={() => editor && onActivate(editor)}>
      {mounted ? <EditorContent editor={editor} /> : <div className="notebook-prose" />}
    </div>
  );
}
