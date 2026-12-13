import Link from "next/link";
import { DeleteLessonButton } from "@/components/admin/DeleteLessonButton";
import { listLessons } from "@/lib/admin";
import { formatDate } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default function AdminHomePage() {
  const lessons = listLessons();

  return (
    <div>
      <div className="admin-heading">
        <h1 className="text-3xl font-semibold">Lessons</h1>
        <Link className="admin-new" href="/admin/new">
          New lesson
        </Link>
      </div>
      <ul className="admin-list">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <div>
              <Link href={`/admin/${lesson.slug}`}>{lesson.title}</Link>
              <p>
                {formatDate(lesson.date)}
                {lesson.updated ? ` · Updated ${formatDate(lesson.updated)}` : ""}
                {lesson.draft ? " · Draft" : ""}
                {lesson.featured ? " · Featured" : ""}
              </p>
            </div>
            <div className="admin-row-actions">
              <Link href={`/admin/${lesson.slug}`}>Edit</Link>
              <DeleteLessonButton slug={lesson.slug} title={lesson.title} />
              {lesson.draft ? null : <Link href={`/posts/${lesson.slug}`}>View</Link>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
