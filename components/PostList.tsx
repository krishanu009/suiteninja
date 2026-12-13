import Link from "next/link";
import { ViewTransition } from "react";
import { formatDate, type PostMeta } from "@/lib/posts";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M4 10h16" />
    </svg>
  );
}

export function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">No posts in this list yet.</p>;
  }

  return (
    <ul>
      {posts.map((post) => {
        const updated = Boolean(post.updated && post.updated !== post.date);
        return (
          <li key={post.slug} className="my-6">
            <Link
              href={`/posts/${post.slug}`}
              className="inline-block text-lg font-medium text-accent decoration-dashed underline-offset-4 hover:underline"
            >
              <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
                <h3 className="inline">{post.title}</h3>
              </ViewTransition>
            </Link>
            <p className="mt-1 flex items-center gap-x-2 text-sm text-muted-foreground">
              <CalendarIcon />
              {updated ? <span>Updated:</span> : null}
              <time dateTime={post.updated ?? post.date}>{formatDate(post.updated ?? post.date)}</time>
            </p>
            <p className="mt-1 leading-relaxed">{post.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
