import type { Metadata } from "next";
import Link from "next/link";
import { AuthorProfile } from "@/components/AuthorProfile";
import { Breadcrumb } from "@/components/Breadcrumb";
import { author, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${author.name}, ${author.role}. What SuiteNinja covers and how to get in touch.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="about-page">
      <Breadcrumb items={[{ label: "About" }]} />
      <header className="about-header post-body">
        <h1 className="mt-6 text-2xl font-semibold tracking-wide not-italic">About {site.name}</h1>
        <p className="mt-4">
          {site.name} is a system-design blog for NetSuite: how to shape solutions on the platform,
          when to customize, how records and processes connect, and what holds up after go-live.
        </p>
        <p>
          Posts and courses are written as engineering notes—clear context, a concrete design choice,
          and the pitfalls worth avoiding.
        </p>
      </header>

      <AuthorProfile />

      <section className="about-explore post-body">
        <h2>What you will find</h2>
        <ul>
          <li>
            <Link href="/blogs">Blog posts</Link> on NetSuite system design, SuiteScript, OAuth,
            Celigo, and related patterns.
          </li>
          <li>
            <Link href="/courses">Courses</Link>—structured tracks such as accounting for developers
            and technical SuiteScript topics.
          </li>
          <li>
            <Link href="/stories">Stories</Link>—short narratives from real implementation quirks.
          </li>
        </ul>
        <p>
          <Link href="/blogs">Read the blog</Link> or browse <Link href="/courses">courses</Link>.
        </p>
      </section>
    </article>
  );
}