import type { Metadata } from "next";
import { DottedCard } from "@/components/DottedCard";
import { SectionHero } from "@/components/SectionHero";
import { getStoryPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Stories",
  description: "Short stories from NetSuite implementations and system design.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  const stories = getStoryPosts();

  return (
    <div>
      <SectionHero title="Stories" />
      <div className="index-grid">
        {stories.map((story) => (
          <DottedCard
            key={story.slug}
            href={`/stories/${story.slug}`}
            transitionName={`story-${story.slug}`}
            title={story.title}
            description={story.description}
            action="Read story"
          />
        ))}
      </div>
    </div>
  );
}