"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteLessonAction } from "@/lib/admin-actions";

export function DeleteLessonButton({
  slug,
  title,
  redirectTo,
}: {
  slug: string;
  title: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function remove() {
    const name = title.trim() || slug;
    if (!window.confirm(`Delete “${name}”? This removes the lesson from the site.`)) return;
    setError("");
    startTransition(async () => {
      const result = await deleteLessonAction(slug);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      if (redirectTo) router.push(redirectTo);
      router.refresh();
    });
  }

  return (
    <span className="admin-delete">
      <button type="button" onClick={remove} disabled={pending || !slug}>
        {pending ? "Deleting…" : "Delete"}
      </button>
      {error ? <span>{error}</span> : null}
    </span>
  );
}
