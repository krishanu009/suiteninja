"use client";

import { useEffect, useState } from "react";
import { ExerciseHost } from "@/components/ExerciseHost";
import { previewPagesAction } from "@/lib/admin-actions";
import { serializeBlocks, splitPages, type Block } from "@/lib/blocks";

export function LessonPreview({
  title,
  description,
  blocks,
}: {
  title: string;
  description: string;
  blocks: Block[];
}) {
  const [html, setHtml] = useState<string[]>([]);
  const [error, setError] = useState("");
  const pages = splitPages(blocks, title);
  const markdown = pages.map((page) => serializeBlocks(page.blocks)).join("\n\n<!-- page -->\n\n");

  useEffect(() => {
    let cancel = false;
    const timer = window.setTimeout(async () => {
      const result = await previewPagesAction(pages.map((page) => serializeBlocks(page.blocks)));
      if (cancel) return;
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setError("");
      setHtml(result.html);
    }, 250);
    return () => {
      cancel = true;
      window.clearTimeout(timer);
    };
  }, [markdown]);

  return (
    <aside className="admin-preview" aria-label="Pages">
      <p className="admin-preview-label">Pages</p>
      {description.trim() ? <p className="admin-preview-description">{description}</p> : null}
      {pages.map((page, index) => (
        <PreviewPage
          key={`${index}-${page.title}`}
          index={index}
          title={page.title}
          empty={page.blocks.length === 0}
          html={html[index] ?? ""}
        />
      ))}
      {error ? <p className="admin-preview-error">{error}</p> : null}
    </aside>
  );
}

function PreviewPage({
  index,
  title,
  empty,
  html,
}: {
  index: number;
  title: string;
  empty: boolean;
  html: string;
}) {
  const [open, setOpen] = useState(true);

  return (
    <details
      className="admin-page"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        <span>Page {index + 1}</span>
        {title}
      </summary>
      <div className="admin-page-body">
        {empty ? (
          <p className="admin-page-empty">Nothing on this page yet.</p>
        ) : (
          <ExerciseHost className="post-body" html={html} />
        )}
      </div>
    </details>
  );
}
