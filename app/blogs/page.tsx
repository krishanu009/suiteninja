import type { Metadata } from "next";
import { DottedCard } from "@/components/DottedCard";
import { SectionHero } from "@/components/SectionHero";
import { getBlogPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blogs",
  description: "NetSuite system design posts and implementation notes.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  const posts = getBlogPosts();

  return (
    <div>
      <SectionHero title="Blogs" />
      <div className="index-grid">
        {posts.map((post) => (
          <DottedCard
            key={post.slug}
            href={`/posts/${post.slug}`}
            transitionName={`post-${post.slug}`}
            title={post.title}
            description={post.description}
            action="Read blog"
          />
        ))}
      </div>
    </div>
  );
}
