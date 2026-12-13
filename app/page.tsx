import Link from "next/link";
import { PostList } from "@/components/PostList";
import { getFeaturedPosts, getRecentPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedPosts();
  const recent = getRecentPosts(4);

  return (
    <div>
      <section className="border-b border-border pt-8 pb-6">
        <h1 className="my-4 inline text-4xl font-bold sm:my-8 sm:text-5xl">{site.name}</h1>{" "}
        <Link href="/rss.xml" className="inline-block align-middle text-accent" aria-label="RSS feed" title="RSS feed">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="inline size-5" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M5 5a14 14 0 0 1 14 14" />
            <path d="M5 11a8 8 0 0 1 8 8" />
            <circle cx="6" cy="18" r="1.4" fill="currentColor" />
          </svg>
        </Link>
        <div className="mt-2 space-y-2 leading-relaxed">
          {site.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-2 leading-relaxed">
          Read the notes or open the{" "}
          <Link href="/posts" className="underline decoration-dashed underline-offset-4 hover:text-accent">
            full list
          </Link>
          .
        </p>
      </section>

      {featured.length > 0 ? (
        <section className="border-b border-border pt-12 pb-6">
          <h2 className="text-2xl font-semibold tracking-wide">Featured</h2>
          <PostList posts={featured} />
        </section>
      ) : null}

      <section className="pt-12 pb-6">
        <h2 className="text-2xl font-semibold tracking-wide">Recent posts</h2>
        <PostList posts={recent} />
      </section>

      <div className="my-8 text-center">
        <Link href="/posts" className="inline-flex items-center gap-1 hover:text-accent">
          All posts
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
