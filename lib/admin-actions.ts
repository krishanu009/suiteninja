"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin, deleteLesson, saveImageFile, saveLesson } from "@/lib/admin";
import type { Block } from "@/lib/blocks";
import { renderMarkdown } from "@/lib/markdown";
import type { CourseSlug, LessonKind } from "@/lib/posts";

export async function saveLessonAction(input: {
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
  try {
    const saved = saveLesson({
      ...input,
      tags: input.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    });
    revalidatePath("/", "layout");
    return { ok: true as const, slug: saved.slug, changed: saved.changed };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not save the lesson." };
  }
}

export async function previewPagesAction(pages: string[]) {
  try {
    assertAdmin();
    const html = await Promise.all(pages.map((page) => renderMarkdown(page)));
    return { ok: true as const, html };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not build the preview." };
  }
}

export async function previewLessonAction(markdown: string) {
  try {
    assertAdmin();
    const html = await renderMarkdown(markdown);
    return { ok: true as const, html };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not build the preview." };
  }
}

export async function uploadImageAction(formData: FormData) {
  try {
    const file = formData.get("file");
    if (!(file instanceof File)) return { ok: false as const, error: "Choose an image file." };
    const src = await saveImageFile(file);
    return { ok: true as const, src };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not upload the image." };
  }
}

export async function deleteLessonAction(slug: string) {
  try {
    deleteLesson(slug);
    revalidatePath("/", "layout");
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not delete the lesson." };
  }
}
