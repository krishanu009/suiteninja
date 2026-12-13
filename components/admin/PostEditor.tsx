"use client";

import type { Editor } from "@tiptap/react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type DragEvent as ReactDragEvent } from "react";
import { CodeField } from "@/components/admin/CodeField";
import { DeleteLessonButton } from "@/components/admin/DeleteLessonButton";
import { ExerciseFields } from "@/components/admin/ExerciseFields";
import { FormatToolbar } from "@/components/admin/FormatToolbar";
import { ImageSource } from "@/components/admin/ImageSource";
import { LessonPreview } from "@/components/admin/LessonPreview";
import { RichTextField } from "@/components/admin/RichTextField";
import { saveLessonAction } from "@/lib/admin-actions";
import { emptyExercise, type Block } from "@/lib/blocks";
import type { CourseSlug, LessonKind } from "@/lib/posts";

type EditorBlock = Block & { id: string };

const codeLanguages = ["javascript", "typescript", "json", "html", "css", "python", "sql", "markdown", ""];

export function PostEditor({
  originalSlug,
  slug,
  title,
  description,
  tags,
  featured,
  draft,
  kind,
  course,
  blocks,
}: {
  originalSlug: string;
  slug: string;
  title: string;
  description: string;
  tags: string;
  featured: boolean;
  draft: boolean;
  kind: LessonKind;
  course: CourseSlug;
  blocks: Block[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({ slug, title, description, tags, featured, draft, kind, course });
  const [pageAsk, setPageAsk] = useState<{ index: number; title: string } | null>(null);
  const [items, setItems] = useState<EditorBlock[]>(() => blocks.map((block, index) => ({ ...block, id: `block-${index}` })));
  const nextId = useRef(blocks.length);
  const [overId, setOverId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragId = useRef<string | null>(null);
  const [formatTarget, setFormatTarget] = useState<{ id: string; editor: Editor; kind: "text" | "heading" } | null>(null);
  const [insertMenu, setInsertMenu] = useState<{ id: string; place: "above" | "below" } | null>(null);

  function insertBlock(index: number, block: Block) {
    const id = `block-${nextId.current}`;
    nextId.current += 1;
    setItems((current) => {
      const next = [...current];
      next.splice(index, 0, { ...block, id });
      return next;
    });
    setInsertMenu(null);
  }

  function update(index: number, block: Block) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...block, id: item.id } : item)));
  }

  function beginDrag(event: ReactDragEvent<HTMLSpanElement>, id: string) {
    dragId.current = id;
    event.dataTransfer.setData("text/plain", id);
    event.dataTransfer.effectAllowed = "move";
    setDraggingId(id);
  }

  function finishDrag(event: ReactDragEvent<HTMLLIElement>, id: string) {
    event.preventDefault();
    const fromId = event.dataTransfer.getData("text/plain") || dragId.current;
    dragId.current = null;
    setDraggingId(null);
    setOverId(null);
    if (!fromId || fromId === id) return;
    setItems((current) => {
      const from = current.findIndex((item) => item.id === fromId);
      const to = current.findIndex((item) => item.id === id);
      return reorder(current, from, to);
    });
  }

  function save() {
    setMessage("");
    startTransition(async () => {
      const result = await saveLessonAction({
        originalSlug,
        slug: fields.slug,
        title: fields.title,
        description: fields.description,
        tags: fields.tags,
        featured: fields.featured,
        draft: fields.draft,
        kind: fields.kind,
        course: fields.course,
        blocks: items.map(({ id: _id, ...block }) => block),
      });
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      setMessage(result.changed ? "Saved. The updated date is today." : "Saved. Nothing had changed, so the updated date stayed the same.");
      if (result.slug !== originalSlug) router.push(`/admin/${result.slug}`);
      else router.refresh();
    });
  }

  const previewBlocks = items.map(({ id: _id, ...block }) => block);

  return (
    <div className="admin-workspace">
      <form
        className="admin-editor"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <label>
          Title
          <input value={fields.title} onChange={(event) => setFields({ ...fields, title: event.target.value })} required />
        </label>
        <label>
          Address
          <input value={fields.slug} onChange={(event) => setFields({ ...fields, slug: event.target.value })} placeholder="lesson-address" />
        </label>
        <label>
          Description
          <textarea rows={3} value={fields.description} onChange={(event) => setFields({ ...fields, description: event.target.value })} />
        </label>
        <label>
          Tags
          <input value={fields.tags} onChange={(event) => setFields({ ...fields, tags: event.target.value })} placeholder="Accounting, NetSuite" />
        </label>
        <label>
          Type
          <select
            value={fields.kind}
            onChange={(event) => {
              const next = event.target.value === "course" || event.target.value === "story" ? event.target.value : "post";
              setFields({ ...fields, kind: next });
            }}
          >
            <option value="post">Post</option>
            <option value="course">Course</option>
            <option value="story">Story</option>
          </select>
        </label>
        {fields.kind === "course" ? (
          <label>
            Course
            <select
              value={fields.course}
              onChange={(event) => setFields({ ...fields, course: event.target.value === "technical" ? "technical" : "accounting" })}
            >
              <option value="accounting">Accounting</option>
              <option value="technical">Technical</option>
            </select>
          </label>
        ) : null}
        <div className="admin-checks">
          <label>
            <input type="checkbox" checked={fields.featured} onChange={(event) => setFields({ ...fields, featured: event.target.checked })} />
            Featured
          </label>
          <label>
            <input type="checkbox" checked={fields.draft} onChange={(event) => setFields({ ...fields, draft: event.target.checked })} />
            Draft, hidden from the site
          </label>
        </div>

        <ol className="notebook-cells">
          {items.map((block, index) => (
            <li
              key={block.id}
              data-block-id={block.id}
              className={[
                "notebook-cell",
                block.type === "page" ? "notebook-cell-page" : "",
                overId === block.id && draggingId !== block.id ? "notebook-cell-over" : "",
              ].filter(Boolean).join(" ")}
              onDragOver={(event) => {
                event.preventDefault();
                if (overId !== block.id) setOverId(block.id);
              }}
              onDrop={(event) => finishDrag(event, block.id)}
            >
              {formatTarget?.id === block.id ? <FormatToolbar editor={formatTarget.editor} kind={formatTarget.kind} /> : null}
              {pageAsk?.index === index ? (
                <PageAsk
                  title={pageAsk.title}
                  onTitle={(title) => setPageAsk({ index, title })}
                  onCancel={() => setPageAsk(null)}
                  onAdd={() => {
                    const title = pageAsk.title.trim();
                    if (!title) return;
                    insertBlock(index, { type: "page", title });
                    setPageAsk(null);
                  }}
                />
              ) : null}
              <CellInsert
                place="above"
                open={insertMenu?.id === block.id && insertMenu.place === "above"}
                onToggle={() => setInsertMenu((current) => current?.id === block.id && current.place === "above" ? null : { id: block.id, place: "above" })}
                onCreate={(created) => insertBlock(index, created)}
                onPageBreak={() => {
                  setInsertMenu(null);
                  setPageAsk({ index, title: "" });
                }}
              />
              <span
                className="notebook-grip"
                draggable
                role="button"
                tabIndex={0}
                aria-label="Reorder cell"
                onDragStart={(event) => beginDrag(event, block.id)}
                onDragEnd={() => {
                  dragId.current = null;
                  setDraggingId(null);
                  setOverId(null);
                }}
              >
                <GripIcon />
              </span>
              <div className="notebook-cell-body">
                <div className="notebook-meta">
                  <span>{blockLabel(block)}</span>
                  <button
                    type="button"
                    className="notebook-remove"
                    aria-label="Remove cell"
                    onClick={() => setItems((current) => current.filter((item) => item.id !== block.id))}
                  >
                    Remove
                  </button>
                </div>
                <BlockFields
                  block={block}
                  onChange={(next) => update(index, next)}
                  onActivate={(editor, kind) => setFormatTarget({ id: block.id, editor, kind })}
                  onDeactivate={() => {
                    window.setTimeout(() => {
                      const focused = document.activeElement;
                      if (focused?.closest(".notebook-toolbar") || focused?.closest(".ProseMirror")) return;
                      setFormatTarget((current) => (current?.id === block.id ? null : current));
                    }, 120);
                  }}
                />
              </div>
              <CellInsert
                place="below"
                open={insertMenu?.id === block.id && insertMenu.place === "below"}
                onToggle={() => setInsertMenu((current) => current?.id === block.id && current.place === "below" ? null : { id: block.id, place: "below" })}
                onCreate={(created) => insertBlock(index + 1, created)}
                onPageBreak={() => {
                  setInsertMenu(null);
                  setPageAsk({ index: index + 1, title: "" });
                }}
              />
            </li>
          ))}
          {pageAsk?.index === items.length ? (
            <li className="notebook-cell">
              <PageAsk
                title={pageAsk.title}
                onTitle={(title) => setPageAsk({ index: items.length, title })}
                onCancel={() => setPageAsk(null)}
                onAdd={() => {
                  const title = pageAsk.title.trim();
                  if (!title) return;
                  insertBlock(items.length, { type: "page", title });
                  setPageAsk(null);
                }}
              />
            </li>
          ) : null}
        </ol>

        <div className="admin-save">
          <button type="submit" disabled={pending}>{pending ? "Saving…" : "Save lesson"}</button>
          {originalSlug ? <DeleteLessonButton slug={originalSlug} title={fields.title} redirectTo="/admin" /> : null}
          {message ? <p>{message}</p> : null}
        </div>
      </form>
      <LessonPreview title={fields.title} description={fields.description} blocks={previewBlocks} />
    </div>
  );
}

function BlockFields({
  block,
  onChange,
  onActivate,
  onDeactivate,
}: {
  block: Block;
  onChange: (block: Block) => void;
  onActivate: (editor: Editor, kind: "text" | "heading") => void;
  onDeactivate: () => void;
}) {
  if (block.type === "heading") {
    return (
      <div className="admin-fields">
        <label className="notebook-level-label">
          Level
          <select
            className="notebook-level"
            value={block.level}
            onChange={(event) => onChange({ ...block, level: Number(event.target.value) === 3 ? 3 : 2 })}
          >
            <option value={2}>Section</option>
            <option value={3}>Subsection</option>
          </select>
        </label>
        <RichTextField
          label="Heading"
          kind="heading"
          value={block.text}
          onChange={(text) => onChange({ ...block, text })}
          onActivate={(editor) => onActivate(editor, "heading")}
          onDeactivate={onDeactivate}
        />
      </div>
    );
  }

  if (block.type === "table") return <TableFields block={block} onChange={onChange} />;

  if (block.type === "code") {
    return (
      <div className="admin-fields">
        <label>
          Language
          <select value={block.language} onChange={(event) => onChange({ ...block, language: event.target.value })}>
            {Array.from(new Set([block.language, ...codeLanguages])).map((language) => (
              <option key={language || "plain"} value={language}>
                {language || "Plain text"}
              </option>
            ))}
          </select>
        </label>
        <CodeField value={block.code} language={block.language} onChange={(code) => onChange({ ...block, code })} />
      </div>
    );
  }

  if (block.type === "image") {
    return (
      <div className="admin-fields">
        <ImageSource src={block.src} onSrc={(src) => onChange({ ...block, src })} />
        <label>
          Description of the image
          <input value={block.alt} onChange={(event) => onChange({ ...block, alt: event.target.value })} />
        </label>
        <label>
          Link, optional
          <input value={block.href} placeholder="/posts/another-lesson or https://" onChange={(event) => onChange({ ...block, href: event.target.value })} />
        </label>
      </div>
    );
  }

  if (block.type === "card") {
    return (
      <div className="admin-fields">
        <ImageSource src={block.src} onSrc={(src) => onChange({ ...block, src })} />
        <label>
          Description of the image
          <input value={block.alt} onChange={(event) => onChange({ ...block, alt: event.target.value })} />
        </label>
        <label>
          Card title
          <input value={block.title} onChange={(event) => onChange({ ...block, title: event.target.value })} />
        </label>
        <label>
          Card text
          <textarea rows={3} value={block.text} onChange={(event) => onChange({ ...block, text: event.target.value })} />
        </label>
        <label>
          Link to a page
          <input value={block.href} placeholder="/posts/another-lesson or https://" onChange={(event) => onChange({ ...block, href: event.target.value })} />
        </label>
      </div>
    );
  }

  if (block.type === "exercise") return <ExerciseFields block={block} onChange={onChange} />;

  if (block.type === "yesno") {
    return (
      <div className="admin-fields">
        <label>
          Question
          <textarea rows={3} value={block.question} onChange={(event) => onChange({ ...block, question: event.target.value })} />
        </label>
        <label>
          Answer
          <select value={block.answer} onChange={(event) => onChange({ ...block, answer: event.target.value === "no" ? "no" : "yes" })}>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>
        <label>
          Explanation
          <textarea rows={3} value={block.explanation} onChange={(event) => onChange({ ...block, explanation: event.target.value })} />
        </label>
      </div>
    );
  }

  if (block.type === "page") {
    return (
      <div className="admin-fields">
        <label>
          Next page title
          <input
            value={block.title}
            placeholder="Title for the next page"
            onChange={(event) => onChange({ ...block, title: event.target.value })}
          />
        </label>
      </div>
    );
  }

  return (
    <RichTextField
      label="Text"
      kind="text"
      value={block.text}
      onChange={(text) => onChange({ ...block, text })}
      onActivate={(editor) => onActivate(editor, "text")}
      onDeactivate={onDeactivate}
    />
  );
}

function TableFields({ block, onChange }: { block: Extract<Block, { type: "table" }>; onChange: (block: Block) => void }) {
  function setHeader(index: number, value: string) {
    const headers = block.headers.map((header, headerIndex) => (headerIndex === index ? value : header));
    onChange({ ...block, headers });
  }

  function setCell(rowIndex: number, cellIndex: number, value: string) {
    const rows = block.rows.map((row, index) =>
      index === rowIndex ? row.map((cell, current) => (current === cellIndex ? value : cell)) : row,
    );
    onChange({ ...block, rows });
  }

  function addColumn() {
    onChange({
      ...block,
      headers: [...block.headers, ""],
      rows: block.rows.map((row) => [...row, ""]),
    });
  }

  function addRow() {
    onChange({ ...block, rows: [...block.rows, block.headers.map(() => "")] });
  }

  return (
    <div className="admin-table">
      <table>
        <thead>
          <tr>
            {block.headers.map((header, index) => (
              <th key={index}>
                <input value={header} aria-label={`Column ${index + 1}`} onChange={(event) => setHeader(index, event.target.value)} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {block.headers.map((_, cellIndex) => (
                <td key={cellIndex}>
                  <input
                    value={row[cellIndex] ?? ""}
                    aria-label={`Row ${rowIndex + 1} column ${cellIndex + 1}`}
                    onChange={(event) => setCell(rowIndex, cellIndex, event.target.value)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="admin-block-actions">
        <button type="button" onClick={addColumn}>Add column</button>
        <button type="button" onClick={addRow}>Add row</button>
      </div>
    </div>
  );
}

function emptyTable(): Block {
  return {
    type: "table",
    headers: ["Column 1", "Column 2"],
    rows: [["", ""]],
  };
}

function reorder<T>(items: T[], from: number, to: number) {
  if (from < 0 || to < 0 || from >= items.length || to >= items.length || from === to) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

const cellChoices = ["Text", "Heading", "Table", "Code", "Image", "Image card", "Exercise", "Yes / no"] as const;

function CellInsert({
  place,
  open,
  onToggle,
  onCreate,
  onPageBreak,
}: {
  place: "above" | "below";
  open: boolean;
  onToggle: () => void;
  onCreate: (block: Block) => void;
  onPageBreak: () => void;
}) {
  return (
    <div className={place === "above" ? "notebook-insert notebook-insert-above" : "notebook-insert notebook-insert-below"}>
      <button type="button" className="notebook-insert-button" aria-label={place === "above" ? "Add a cell above" : "Add a cell below"} aria-expanded={open} onClick={onToggle}>
        +
      </button>
      {open ? (
        <div className="notebook-menu">
          {cellChoices.map((label) => (
            <button key={label} type="button" onClick={() => onCreate(createCell(label))}>
              {label}
            </button>
          ))}
          <button type="button" onClick={onPageBreak}>
            Page break
          </button>
        </div>
      ) : null}
    </div>
  );
}

function PageAsk({
  title,
  onTitle,
  onCancel,
  onAdd,
}: {
  title: string;
  onTitle: (title: string) => void;
  onCancel: () => void;
  onAdd: () => void;
}) {
  return (
    <div className="notebook-page-ask">
      <label>
        Next page title
        <input
          autoFocus
          value={title}
          placeholder="Title for the next page"
          onChange={(event) => onTitle(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onAdd();
            } else if (event.key === "Escape") {
              event.preventDefault();
              onCancel();
            }
          }}
        />
      </label>
      <div className="admin-block-actions">
        <button type="button" onClick={onAdd} disabled={!title.trim()}>
          Add page break
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function createCell(label: (typeof cellChoices)[number]): Block {
  if (label === "Heading") return { type: "heading", level: 2, text: "" };
  if (label === "Table") return emptyTable();
  if (label === "Code") return { type: "code", language: "javascript", code: "" };
  if (label === "Image") return { type: "image", src: "", alt: "", href: "" };
  if (label === "Image card") return { type: "card", src: "", alt: "", href: "", title: "", text: "" };
  if (label === "Exercise") return emptyExercise();
  if (label === "Yes / no") return { type: "yesno", question: "", answer: "yes", explanation: "" };
  return { type: "markdown", text: "" };
}

function GripIcon() {
  return (
    <svg viewBox="0 0 10 16" aria-hidden="true">
      <circle cx="2" cy="2" r="1.1" />
      <circle cx="8" cy="2" r="1.1" />
      <circle cx="2" cy="8" r="1.1" />
      <circle cx="8" cy="8" r="1.1" />
      <circle cx="2" cy="14" r="1.1" />
      <circle cx="8" cy="14" r="1.1" />
    </svg>
  );
}

function blockLabel(block: Block) {
  if (block.type === "markdown") return "Text";
  if (block.type === "heading") return block.level === 3 ? "Subsection" : "Section";
  if (block.type === "table") return "Table";
  if (block.type === "code") return "Code";
  if (block.type === "image") return "Image";
  if (block.type === "card") return "Image card";
  if (block.type === "exercise") return "Exercise";
  if (block.type === "page") return "Page break";
  return "Yes / no";
}
