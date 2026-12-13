import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeStringify, { allowDangerousHtml: true });

export function toEditorHtml(value: string, kind: "text" | "heading") {
  const trimmed = value.trim();
  if (!trimmed) return "<p></p>";
  if (kind === "heading") {
    if (/^<p[\s>]/i.test(trimmed)) return trimmed;
    if (trimmed.startsWith("<")) return `<p>${trimmed}</p>`;
    return `<p>${escapeHtml(trimmed)}</p>`;
  }
  if (/^</.test(trimmed)) return trimmed;
  return String(processor.processSync(trimmed));
}

export function fromHeadingHtml(html: string) {
  const match = html.trim().match(/^<p>([\s\S]*)<\/p>$/i);
  return (match ? match[1] : html).replace(/<br\s*\/?>/gi, "").trim();
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
