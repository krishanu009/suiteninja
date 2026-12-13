import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Tags",
  description: "Topics across SuiteNinja: NetSuite, SuiteScript, system design, and more.",
  alternates: { canonical: "/tags" },
};

export default function TagsPage() {
  const tags = getTags();

  return (
    <div>
      <Breadcrumb items={[{ label: "Tags" }]} />
      <h1 className="mt-6 text-2xl font-semibold tracking-wide">Tags</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Each tag is its own page, so a course or a SuiteScript topic can be found on its own URL.
      </p>
      <ul className="mt-8 space-y-3">
        {tags.map((tag) => (
          <li key={tag.slug}>
            <Link href={`/tags/${tag.slug}`} className="text-lg text-accent hover:underline">
              {tag.name}
            </Link>
            <span className="ml-2 text-sm text-muted-foreground">
              {tag.count} {tag.count === 1 ? "post" : "posts"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
