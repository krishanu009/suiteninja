import type { Metadata } from "next";
import { PostsIndex } from "@/components/PostsIndex";

export const metadata: Metadata = {
  title: "Posts",
  description: "NetSuite system design posts, newest first.",
  alternates: { canonical: "/posts" },
};

export default function PostsPage() {
  return <PostsIndex page={1} />;
}
