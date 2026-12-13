import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { cache } from "react";

export type TocItem = {
  depth: 2 | 3;
  text: string;
  id: string;
};

export type LessonKind = "post" | "course" | "story";
export type CourseSlug = "accounting" | "technical";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  featured: boolean;
  kind: LessonKind;
  course: CourseSlug;
};

export type Post = PostMeta & {
  content: string;
  readingMinutes: number;
  toc: TocItem[];
};

const postsDirectory = path.join(process.cwd(), "content", "posts");

export const POSTS_PER_PAGE = 4;

export function paginatePosts<T>(items: T[], page: number, perPage = POSTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(page, 1), totalPages);
  const start = (current - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    totalPages,
    page: current,
  };
}

export function pageCount(total: number, perPage = POSTS_PER_PAGE) {
  return Math.max(1, Math.ceil(total / perPage));
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

/** Plain heading label for TOC and anchors (matches rehype heading text). */
export function headingPlainText(raw: string) {
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&[a-z]+;/gi, " ")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${day} ${months[month - 1]}, ${year}`;
}

export function freshnessLabel(post: Pick<PostMeta, "date" | "updated">) {
  const revised = Boolean(post.updated && post.updated !== post.date);
  const iso = revised ? post.updated! : post.date;
  const [year, month, day] = iso.split("-").map(Number);
  const then = Date.UTC(year, month - 1, day);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today - then) / 86_400_000);
  const prefix = revised ? "Updated" : "Published";
  if (days <= 0) return `${prefix} today`;
  if (days === 1) return `${prefix} yesterday`;
  if (days < 14) return `${prefix} ${days} days ago`;
  if (days < 56) {
    const weeks = Math.max(1, Math.round(days / 7));
    return `${prefix} ${weeks} week${weeks === 1 ? "" : "s"} ago`;
  }
  return `${prefix} ${formatDate(iso)}`;
}

export function displayDate(post: Pick<PostMeta, "date" | "updated">) {
  if (post.updated && post.updated !== post.date) {
    return `Updated: ${formatDate(post.updated)}`;
  }
  return formatDate(post.date);
}

function asDateString(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return String(value ?? "");
}

export function classifyLesson(input: { kind?: unknown; course?: unknown; tags: string[] }): {
  kind: LessonKind;
  course: CourseSlug;
} {
  const tags = input.tags.map((tag) => slugify(tag));
  const inferred: CourseSlug | null = tags.includes("accounting")
    ? "accounting"
    : tags.includes("user-events") || tags.includes("netsuite")
      ? "technical"
      : null;
  const course: CourseSlug = input.course === "technical" || input.course === "accounting" ? input.course : inferred ?? "accounting";

  if (input.kind === "post" || input.kind === "story" || input.kind === "course") {
    return { kind: input.kind, course };
  }
  if (inferred) return { kind: "course", course: inferred };
  return { kind: "post", course };
}

export function extractToc(markdown: string): TocItem[] {
  const toc: TocItem[] = [];
  const counts = new Map<string, number>();
  let inFence = false;
  let pageTitlePending = false;

  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) {
      const language = line.slice(3).trim();
      if (!inFence && language === "page") {
        inFence = true;
        pageTitlePending = true;
        continue;
      }
      inFence = !inFence;
      pageTitlePending = false;
      continue;
    }
    if (pageTitlePending) {
      const text = line.trim();
      if (!text) continue;
      pageTitlePending = false;
      pushToc(toc, counts, 2, text);
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const plain = headingPlainText(match[2]);
    if (!plain) continue;
    pushToc(toc, counts, match[1].length as 2 | 3, plain);
  }

  return toc;
}

function pushToc(toc: TocItem[], counts: Map<string, number>, depth: 2 | 3, text: string) {
  const base = slugify(text) || "page";
  const count = counts.get(base) ?? 0;
  counts.set(base, count + 1);
  toc.push({
    depth,
    text,
    id: count === 0 ? base : `${base}-${count}`,
  });
}

function readingMinutes(markdown: string) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function readPostFile(fileName: string): Post | null {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(raw);

  if (data.draft === true) return null;

  const title = String(data.title ?? slug);
  const description = String(data.description ?? "");
  const date = asDateString(data.date);
  const updated = data.updated ? asDateString(data.updated) : undefined;
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
  const placement = classifyLesson({ kind: data.kind, course: data.course, tags });

  return {
    slug,
    title,
    description,
    date,
    updated,
    tags,
    featured: data.featured === true,
    kind: placement.kind,
    course: placement.course,
    content: content.trim(),
    readingMinutes: readingMinutes(content),
    toc: extractToc(content),
  };
}

export const getPosts = cache((): Post[] => {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map(readPostFile)
    .filter((post): post is Post => post !== null)
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
});

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

export function getBlogPosts() {
  return getPosts().filter((post) => post.kind === "post");
}

export function getCourseLessons(course: CourseSlug) {
  return getPosts()
    .filter((post) => post.kind === "course" && post.course === course)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getStoryPosts() {
  return getPosts().filter((post) => post.kind === "story");
}

export function getStoryPost(slug: string) {
  const post = getPost(slug);
  return post?.kind === "story" ? post : undefined;
}

export function getFeaturedPosts() {
  return getBlogPosts().filter((post) => post.featured);
}

export function getRecentPosts(limit = 4) {
  const featured = new Set(getFeaturedPosts().map((post) => post.slug));
  return getBlogPosts()
    .filter((post) => !featured.has(post.slug))
    .slice(0, limit);
}

export function getTags() {
  const counts = new Map<string, { name: string; count: number }>();

  for (const post of getBlogPosts()) {
    for (const tag of post.tags) {
      const slug = slugify(tag);
      const current = counts.get(slug);
      if (current) current.count += 1;
      else counts.set(slug, { name: tag, count: 1 });
    }
  }

  return [...counts.entries()]
    .map(([slug, value]) => ({ slug, ...value }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getPostsByTag(tagSlug: string) {
  return getBlogPosts().filter((post) =>
    post.tags.some((tag) => slugify(tag) === tagSlug),
  );
}

export function getAdjacentPosts(slug: string) {
  const posts = getBlogPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}
