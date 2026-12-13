import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Pagination } from "@/components/Pagination";
import { PostList } from "@/components/PostList";
import { getPostsByTag, getTags, paginatePosts } from "@/lib/posts";

export function generateStaticParams() {
  return getTags().map((tag) => ({ tag: tag.slug }));
}

type TagPageProps = { params: Promise<{ tag: string }> };

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const match = getTags().find((item) => item.slug === tag);
  if (!match) return { title: "Tag not found" };

  return {
    title: match.name,
    description: `Study notes tagged ${match.name}.`,
    alternates: { canonical: `/tags/${match.slug}` },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const match = getTags().find((item) => item.slug === tag);
  if (!match) notFound();

  const posts = getPostsByTag(tag);
  const { items, totalPages } = paginatePosts(posts, 1);

  return (
    <div>
      <Breadcrumb
        items={[
          { href: "/tags", label: "Tags" },
          { label: match.name.toLowerCase() },
        ]}
      />
      <h1 className="mt-6 text-2xl font-semibold tracking-wide text-accent">{match.name}</h1>
      <p className="mt-2 text-muted-foreground">
        {posts.length} {posts.length === 1 ? "lesson" : "lessons"}
      </p>
      <div className="mt-4">
        <PostList posts={items} />
      </div>
      <Pagination
        page={1}
        totalPages={totalPages}
        hrefFor={(nextPage) =>
          nextPage <= 1 ? `/tags/${match.slug}` : `/tags/${match.slug}/page/${nextPage}`
        }
      />
    </div>
  );
}
