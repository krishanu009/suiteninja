"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type SearchPost = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
};

export function SearchDialog({
  posts,
  open,
  onClose,
}: {
  posts: SearchPost[];
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const router = useRouter();
  const needle = query.trim().toLowerCase();

  const results = needle
    ? posts.filter((post) => {
        const haystack = [post.title, post.description, post.tags.join(" ")]
          .join(" ")
          .toLowerCase();
        return haystack.includes(needle);
      })
    : posts;

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-xl border border-border bg-background shadow-lg"
      >
        <h2 id={titleId} className="sr-only">
          Search posts
        </h2>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search lessons"
          className="w-full border-b border-border bg-transparent px-4 py-3 outline-none"
        />
        <ul className="max-h-[50vh] overflow-y-auto py-2">
          {results.length === 0 ? (
            <li className="px-4 py-3 text-muted-foreground">No matching lessons.</li>
          ) : (
            results.map((post) => (
              <li key={post.slug}>
                <a
                  href={`/posts/${post.slug}`}
                  className="block px-4 py-2.5 hover:bg-muted"
                  onClick={(event) => {
                    event.preventDefault();
                    onClose();
                    router.push(`/posts/${post.slug}`);
                  }}
                >
                  <span className="block text-accent">{post.title}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {post.description}
                  </span>
                </a>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
