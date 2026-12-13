import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ViewTransition } from "react";
import { AuthorLink } from "@/components/AuthorLink";
import { AuthorByline } from "@/components/AuthorProfile";
import { BackButton } from "@/components/BackButton";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PostBody } from "@/components/PostBody";
import { PostRail } from "@/components/PostRail";
import { TableOfContents } from "@/components/TableOfContents";
import {
  freshnessLabel,
  getAdjacentPosts,
  getBlogPosts,
  getCourseLessons,
  getPost,
  getPosts,
} from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return getPosts()
    .filter((post) => post.kind !== "story")
    .map((post) => ({ slug: post.slug }));
}

type PostPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post not found" };

  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
      authors: [site.author],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  if (post.kind === "story") redirect(`/stories/${post.slug}`);

  const courseLessons = post.kind === "course" ? getCourseLessons(post.course) : [];
  const courseIndex = courseLessons.findIndex((lesson) => lesson.slug === post.slug);
  const { newer, older } =
    post.kind === "course" && courseIndex >= 0
      ? {
          newer: courseIndex < courseLessons.length - 1 ? courseLessons[courseIndex + 1] : undefined,
          older: courseIndex > 0 ? courseLessons[courseIndex - 1] : undefined,
        }
      : getAdjacentPosts(post.slug);
  const relatedSource = post.kind === "course" ? getCourseLessons(post.course) : getBlogPosts();
  const related = relatedSource
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => {
      const score = (item: typeof a) =>
        item.tags.some((tag) => post.tags.includes(tag)) ? 1 : 0;
      return score(b) - score(a);
    })
    .slice(0, 5);
  const url = absoluteUrl(`/posts/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Person", name: site.author, url: absoluteUrl(site.authorPage) },
    publisher: { "@type": "Person", name: site.author },
    mainEntityOfPage: url,
    url,
    keywords: post.tags.join(", "),
  };

  return (
    <article className="post-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="post-main">
        <Breadcrumb
          items={[
            post.kind === "course"
              ? { href: `/courses/${post.course}`, label: "Courses" }
              : { href: "/blogs", label: "Blogs" },
            { label: post.title },
          ]}
        />
        <BackButton />
        <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
          <h1 className="post-title text-foreground">{post.title}</h1>
        </ViewTransition>
        {post.description ? <p className="post-lede">{post.description}</p> : null}
        <p className="post-meta">
          <span className="post-meta-item">
            <span className="post-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="3.2" />
                <path d="M5.5 19.2a6.5 6.5 0 0 1 13 0" />
              </svg>
            </span>
            <AuthorLink />
          </span>
          <time className="post-meta-item" dateTime={post.updated ?? post.date}>
            <span className="post-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 3.5v3M16 3.5v3M4 10h16" />
              </svg>
            </span>
            {freshnessLabel(post)}
          </time>
          <span className="post-meta-item">
            <span className="post-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4.5l3 2" />
              </svg>
            </span>
            {post.readingMinutes} min read
          </span>
        </p>
      </div>
      <TableOfContents toc={post.toc} />
      <div className="post-copy">
        <PostBody content={post.content} />
        {post.kind === "post" ? <AuthorByline /> : null}
        <hr className="my-8 border-dashed" />
        <nav aria-label="More posts" className="grid gap-4 sm:grid-cols-2">
          {older ? (
            <Link href={`/posts/${older.slug}`} className="hover:text-accent">
              <span className="block text-sm text-muted-foreground">
                {post.kind === "course" ? "Previous lesson" : "Previous post"}
              </span>
              {older.title}
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/posts/${newer.slug}`} className="hover:text-accent sm:text-right">
              <span className="block text-sm text-muted-foreground">
                {post.kind === "course" ? "Next lesson" : "Next post"}
              </span>
              {newer.title}
            </Link>
          ) : null}
        </nav>
      </div>
      <PostRail
        post={post}
        related={related}
        courseLessons={courseLessons.map((lesson) => ({ slug: lesson.slug, title: lesson.title }))}
      />
    </article>
  );
}
