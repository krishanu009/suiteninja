import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { parseBlocks, serializeBlocks, type Block } from "@/lib/blocks";
import { classifyLesson, slugify, type CourseSlug, type LessonKind } from "@/lib/posts";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type LessonFile = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  kind: LessonKind;
  course: CourseSlug;
  blocks: Block[];
};

export function adminEnabled() {
  return process.env.ADMIN_ENABLED === "true";
}

export function assertAdmin() {
  if (!adminEnabled()) {
    throw new Error("The admin editor is turned off.");
  }
}

export function listLessons(): LessonFile[] {
  assertAdmin();
  return readLessons().sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
}

export function getLesson(slug: string): LessonFile | null {
  assertAdmin();
  return readLessons().find((lesson) => lesson.slug === slug) ?? null;
}

export function saveLesson(input: {
  originalSlug: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  kind: LessonKind;
  course: CourseSlug;
  blocks: Block[];
}) {
  assertAdmin();
  const slug = slugify(input.slug || input.title);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Use a slug made of lowercase letters, numbers, and dashes.");
  }

  const original = input.originalSlug ? getLesson(input.originalSlug) : null;
  if (original && original.slug !== slug && fs.existsSync(lessonPath(slug))) {
    throw new Error("Another lesson already uses that address.");
  }
  if (!original && fs.existsSync(lessonPath(slug))) {
    throw new Error("Another lesson already uses that address.");
  }

  const title = input.title.trim();
  if (!title) throw new Error("Add a title before saving.");

  const description = input.description.trim();
  const tags = input.tags.map((tag) => tag.trim()).filter(Boolean);
  const kind = input.kind === "course" || input.kind === "story" ? input.kind : "post";
  const course: CourseSlug = input.course === "technical" ? "technical" : "accounting";
  const body = serializeBlocks(input.blocks).trim();
  const changed = !original || lessonChanged(original, {
    title,
    description,
    tags,
    featured: input.featured,
    draft: input.draft,
    kind,
    course,
    body,
  });

  if (original && original.slug === slug && !changed) {
    return { slug, changed: false };
  }

  const today = todayISO();
  const date = original?.date || today;
  const updated = original && changed ? today : original?.updated;

  const file = renderLesson({
    title,
    description,
    date,
    updated: changed ? updated : original?.updated,
    tags,
    featured: input.featured,
    draft: input.draft,
    kind,
    course,
    body,
  });

  fs.mkdirSync(postsDirectory, { recursive: true });
  fs.writeFileSync(lessonPath(slug), file, "utf8");
  if (original && original.slug !== slug) fs.unlinkSync(lessonPath(original.slug));

  return { slug, changed };
}

export function deleteLesson(slug: string) {
  assertAdmin();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("That lesson address is not valid.");
  }
  const file = lessonPath(slug);
  if (!fs.existsSync(file)) throw new Error("That lesson is already gone.");
  fs.unlinkSync(file);
}

const mediaDirectory = path.join(process.cwd(), "public", "media");

export async function saveImageFile(file: File) {
  assertAdmin();
  if (file.size > 5 * 1024 * 1024) throw new Error("Use an image smaller than 5 MB.");
  const extensions: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/gif": "gif",
    "image/webp": "webp",
  };
  const extension = extensions[file.type];
  if (!extension) throw new Error("Use a PNG, JPG, GIF, or WebP image.");
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
  fs.mkdirSync(mediaDirectory, { recursive: true });
  fs.writeFileSync(path.join(mediaDirectory, name), Buffer.from(await file.arrayBuffer()));
  return `/media/${name}`;
}

function lessonChanged(
  original: LessonFile,
  next: {
    title: string;
    description: string;
    tags: string[];
    featured: boolean;
    draft: boolean;
    kind: LessonKind;
    course: CourseSlug;
    body: string;
  },
) {
  return (
    original.title !== next.title ||
    original.description !== next.description ||
    original.featured !== next.featured ||
    original.draft !== next.draft ||
    original.kind !== next.kind ||
    original.course !== next.course ||
    original.tags.join("\n") !== next.tags.join("\n") ||
    serializeBlocks(original.blocks).trim() !== next.body
  );
}

function readLessons(): LessonFile[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readLesson(file))
    .filter((lesson): lesson is LessonFile => lesson !== null);
}

function readLesson(fileName: string): LessonFile | null {
  const slug = fileName.replace(/\.md$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const raw = fs.readFileSync(lessonPath(slug), "utf8");
  const { data, content } = matter(raw);
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
  const placement = classifyLesson({ kind: data.kind, course: data.course, tags });
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: asDateString(data.date),
    updated: data.updated ? asDateString(data.updated) : undefined,
    tags,
    featured: data.featured === true,
    draft: data.draft === true,
    kind: placement.kind,
    course: placement.course,
    blocks: parseBlocks(content.trim()),
  };
}

function renderLesson(lesson: {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  kind: LessonKind;
  course: CourseSlug;
  body: string;
}) {
  const lines = [
    "---",
    `title: ${yamlString(lesson.title)}`,
    `description: ${yamlString(lesson.description)}`,
    `date: "${lesson.date}"`,
  ];
  if (lesson.updated) lines.push(`updated: "${lesson.updated}"`);
  if (lesson.tags.length === 0) {
    lines.push("tags: []");
  } else {
    lines.push("tags:");
    for (const tag of lesson.tags) lines.push(`  - ${yamlString(tag)}`);
  }
  lines.push(`kind: ${lesson.kind}`);
  if (lesson.kind === "course") lines.push(`course: ${lesson.course}`);
  if (lesson.featured) lines.push("featured: true");
  if (lesson.draft) lines.push("draft: true");
  lines.push("---", "", lesson.body, "");
  return lines.join("\n");
}

function yamlString(value: string) {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, " ")}"`;
}

function asDateString(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return String(value ?? "").slice(0, 10);
}

function todayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function lessonPath(slug: string) {
  return path.join(postsDirectory, `${slug}.md`);
}
