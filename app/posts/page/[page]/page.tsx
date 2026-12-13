import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PostsIndex } from "@/components/PostsIndex";
import { getBlogPosts, pageCount } from "@/lib/posts";

type PageProps = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  const total = pageCount(getBlogPosts().length);
  return Array.from({ length: Math.max(0, total - 1) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Posts (page ${page})`,
    description: "NetSuite system design posts, newest first.",
    alternates: { canonical: `/posts/page/${page}` },
  };
}

export default async function PostsPaged({ params }: PageProps) {
  const { page } = await params;
  const number = Number(page);
  if (!Number.isInteger(number) || number < 1) notFound();
  if (number === 1) redirect("/posts");
  return <PostsIndex page={number} />;
}
