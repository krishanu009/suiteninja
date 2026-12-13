import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div>
      <h1 className="text-4xl font-medium tracking-tight">Page not found</h1>
      <p className="mt-4 leading-relaxed">That address does not match a lesson or a tag.</p>
      <p className="mt-4">
        <Link href="/posts" className="text-accent hover:underline">
          Browse all posts
        </Link>
      </p>
    </div>
  );
}
