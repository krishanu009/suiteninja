import Link from "next/link";
import { getCourse } from "@/lib/courses";
import { slugify, type Post } from "@/lib/posts";

export function PostRail({
  post,
  related,
  courseLessons,
}: {
  post: Pick<Post, "slug" | "tags" | "kind" | "course">;
  related: { slug: string; title: string }[];
  courseLessons?: { slug: string; title: string }[];
}) {
  const course = post.kind === "course" ? getCourse(post.course) : undefined;

  return (
    <aside className="post-side">
      {course ? (
        <section>
          <p className="post-rail-label">Course</p>
          <Link href={`/courses/${course.slug}`} className="post-side-link">
            {course.title}
          </Link>
          {courseLessons && courseLessons.length > 0 ? (
            <ol className="post-side-lessons mt-2">
              {courseLessons.map((lesson, index) => {
                const short =
                  lesson.title.replace(/^Lesson\s+\d+:\s*/i, "").trim() || lesson.title;
                return (
                  <li
                    key={lesson.slug}
                    className={`post-side-lesson${lesson.slug === post.slug ? " is-current" : ""}`}
                  >
                    <Link href={`/posts/${lesson.slug}`}>
                      <span className="text-muted-foreground tabular-nums">{index + 1}.</span> {short}
                    </Link>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="mt-1 text-muted-foreground leading-snug">{course.description}</p>
          )}
        </section>
      ) : null}
      {post.tags.length > 0 ? (
        <section>
          <p className="post-rail-label">Tags</p>
          <ul className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link href={`/tags/${slugify(tag)}`} className="post-tag">
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {related.length > 0 && !courseLessons?.length ? (
        <section>
          <p className="post-rail-label">More notes</p>
          <ul className="space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/posts/${item.slug}`} className="post-side-link">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </aside>
  );
}
