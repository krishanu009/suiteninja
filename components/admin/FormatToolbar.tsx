"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import type { ReactNode } from "react";

const fonts = [
  ["Arial", "Arial, sans-serif"],
  ["Georgia", "Georgia, serif"],
  ["Times", "Times New Roman, serif"],
  ["Verdana", "Verdana, sans-serif"],
  ["Courier", "Courier New, monospace"],
  ["Palatino", "Palatino, serif"],
] as const;

const sizes = [
  ["Small", "0.9rem"],
  ["Normal", "1rem"],
  ["Large", "1.25rem"],
  ["Larger", "1.5rem"],
  ["Title", "2rem"],
] as const;

export function FormatToolbar({
  editor,
  kind,
}: {
  editor: Editor | null;
  kind: "text" | "heading" | null;
}) {
  const active = useEditorState({
    editor,
    selector: ({ editor: current }) => {
      if (!current) return null;
      const seen = readCellStyle(current);
      return {
        bold: current.isActive("bold") || seen.bold,
        italic: current.isActive("italic") || seen.italic,
        underline: current.isActive("underline") || seen.underline,
        bullet: current.isActive("bulletList"),
        ordered: current.isActive("orderedList"),
        link: current.isActive("link"),
        color: seen.color,
        fontSize: seen.fontSize,
        fontFamily: seen.fontFamily,
      };
    },
  });

  function run(action: (current: Editor) => void) {
    if (!editor) return;
    action(editor);
  }

  function setLink() {
    if (!editor) return;
    const previous = editor.getAttributes("link").href;
    const href = window.prompt("Link address", typeof previous === "string" && previous ? previous : "/posts/");
    if (href === null) return;
    if (!href.trim()) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: href.trim() }).run();
  }

  return (
    <div className="notebook-toolbar" role="toolbar" aria-label="Formatting">
      <ToolButton label="Bold" active={active?.bold} disabled={!editor} onClick={() => run((current) => current.chain().focus().toggleBold().run())}>
        <strong>B</strong>
      </ToolButton>
      <ToolButton label="Italic" active={active?.italic} disabled={!editor} onClick={() => run((current) => current.chain().focus().toggleItalic().run())}>
        <em>I</em>
      </ToolButton>
      <ToolButton label="Underline" active={active?.underline} disabled={!editor} onClick={() => run((current) => current.chain().focus().toggleUnderline().run())}>
        <span className="notebook-underline">U</span>
      </ToolButton>
      <ToolButton label="Link" active={active?.link} disabled={!editor} onClick={setLink}>
        <LinkIcon />
      </ToolButton>
      <span className="notebook-toolbar-rule" />
      <label className="notebook-color">
        <span className="sr-only">Text color</span>
        <input
          type="color"
          aria-label="Text color"
          disabled={!editor}
          value={active?.color ?? "#282728"}
          onChange={(event) => run((current) => current.chain().focus().setColor(event.target.value).run())}
        />
      </label>
      <select
        aria-label="Font size"
        disabled={!editor}
        value={active?.fontSize || "1rem"}
        onChange={(event) =>
          run((current) => {
            const size = event.target.value;
            if (!size) current.chain().focus().unsetFontSize().run();
            else current.chain().focus().setFontSize(size).run();
          })
        }
      >
        {sizes.map(([name, size]) => (
          <option key={size} value={size}>
            {name}
          </option>
        ))}
      </select>
      <select
        aria-label="Font"
        disabled={!editor}
        value={fonts.some(([, font]) => font === active?.fontFamily) ? active?.fontFamily : ""}
        onChange={(event) =>
          run((current) => {
            const font = event.target.value;
            if (!font) current.chain().focus().unsetFontFamily().run();
            else current.chain().focus().setFontFamily(font).run();
          })
        }
      >
        <option value="">Site</option>
        {fonts.map(([name, font]) => (
          <option key={name} value={font}>
            {name}
          </option>
        ))}
      </select>
      {kind === "text" ? (
        <>
          <span className="notebook-toolbar-rule" />
          <ToolButton label="Bulleted list" active={active?.bullet} disabled={!editor} onClick={() => run((current) => current.chain().focus().toggleBulletList().run())}>
            <ListIcon ordered={false} />
          </ToolButton>
          <ToolButton label="Numbered list" active={active?.ordered} disabled={!editor} onClick={() => run((current) => current.chain().focus().toggleOrderedList().run())}>
            <ListIcon ordered />
          </ToolButton>
        </>
      ) : null}
    </div>
  );
}

const sizeValues = sizes.map(([, size]) => size);

function readCellStyle(editor: Editor) {
  const fallback = { bold: false, italic: false, underline: false, color: "#282728", fontSize: "1rem", fontFamily: "" };
  try {
    const dom = editor.view.domAtPos(editor.state.selection.from).node;
    const element = dom instanceof HTMLElement ? dom : dom.parentElement;
    if (!element) return fallback;
    const style = window.getComputedStyle(element);
    const root = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    const rem = Number.parseFloat(style.fontSize) / root;
    const fontSize = sizeValues.reduce((nearest, size) =>
      Math.abs(Number.parseFloat(size) - rem) < Math.abs(Number.parseFloat(nearest) - rem) ? size : nearest,
    );
    const family = style.fontFamily.toLowerCase();
    const fontFamily = fonts.find(([, value]) => family.includes(value.split(",")[0].trim().toLowerCase()))?.[1] ?? "";
    const weight = style.fontWeight;
    return {
      bold: weight === "bold" || Number.parseInt(weight, 10) >= 600,
      italic: style.fontStyle === "italic",
      underline: style.textDecorationLine.includes("underline"),
      color: toHex(style.color),
      fontSize,
      fontFamily,
    };
  } catch {
    return fallback;
  }
}

function toHex(color: string) {
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!match) return "#282728";
  return `#${match.slice(1, 4).map((part) => Number(part).toString(16).padStart(2, "0")).join("")}`;
}

function ToolButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="notebook-tool"
      aria-label={label}
      title={label}
      aria-pressed={active ?? false}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M6.7 9.3a2.6 2.6 0 0 0 3.7 0l1.8-1.8a2.6 2.6 0 0 0-3.7-3.7L7.6 4.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M9.3 6.7a2.6 2.6 0 0 0-3.7 0L3.8 8.5a2.6 2.6 0 1 0 3.7 3.7l.9-.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ListIcon({ ordered }: { ordered: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      {ordered ? <text x="0.4" y="5.2" fontSize="5">1</text> : <circle cx="2.2" cy="3.2" r="1" fill="currentColor" />}
      <path d="M5 3.2h9M5 8h9M5 12.8h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      {ordered ? <text x="0.4" y="14.4" fontSize="5">2</text> : <circle cx="2.2" cy="12.8" r="1" fill="currentColor" />}
      {ordered ? null : <circle cx="2.2" cy="8" r="1" fill="currentColor" />}
    </svg>
  );
}
