import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { BackButton } from "@/components/BackButton";
import { PostBody } from "@/components/PostBody";
import { getStoryPost, getStoryPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getStoryPosts().map((story) => ({ slug: story.slug }));
}

type StoryPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryPost(slug);
  if (!story) return { title: "Story not found" };
  return {
    title: story.title,
    description: story.description,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: {
      type: "article",
      title: story.title,
      description: story.description,
      publishedTime: story.date,
      modifiedTime: story.updated ?? story.date,
      authors: [site.author],
    },
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = getStoryPost(slug);
  if (!story) notFound();

  return (
    <article className="pb-8">
      <BackButton />
      <ViewTransition name={`story-${story.slug}`} share="morph" default="none">
        <h1 className="inline-block text-3xl font-bold text-accent sm:text-4xl">{story.title}</h1>
      </ViewTransition>
      <div className="mt-6">
        <PostBody content={story.content} />
      </div>
    </article>
  );
}