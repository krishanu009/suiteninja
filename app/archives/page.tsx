import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { displayDate, getBlogPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Archives",
  description: "Every study note, grouped by year.",
  alternates: { canonical: "/archives" },
};

export default function ArchivesPage() {
  const groups = new Map<string, ReturnType<typeof getBlogPosts>>();

  for (const post of getBlogPosts()) {
    const year = (post.updated ?? post.date).slice(0, 4);
    const list = groups.get(year) ?? [];
    list.push(post);
    groups.set(year, list);
  }

  const years = [...groups.keys()].sort((a, b) => b.localeCompare(a));

  return (
    <div>
      <Breadcrumb items={[{ label: "Archives" }]} />
      <h1 className="mt-6 text-2xl font-semibold tracking-wide">Archives</h1>
      <div className="mt-8 space-y-10">
        {years.map((year) => (
          <section key={year}>
            <h2 className="text-2xl font-medium">{year}</h2>
            <ul className="mt-4 space-y-3">
              {groups.get(year)?.map((post) => (
                <li key={post.slug} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <Link href={`/posts/${post.slug}`} className="text-accent hover:underline">
                    {post.title}
                  </Link>
                  <time className="text-sm text-muted-foreground" dateTime={post.updated ?? post.date}>
                    {displayDate(post)}
                  </time>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
