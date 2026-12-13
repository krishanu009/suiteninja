import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/PostEditor";
import { getLesson } from "@/lib/admin";

export const dynamic = "force-dynamic";

type EditorPageProps = { params: Promise<{ slug: string }> };

export default async function EditLessonPage({ params }: EditorPageProps) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  return (
    <div>
      <h1 className="mt-6 text-3xl font-semibold">Edit lesson</h1>
      <PostEditor
        key={lesson.slug}
        originalSlug={lesson.slug}
        slug={lesson.slug}
        title={lesson.title}
        description={lesson.description}
        tags={lesson.tags.join(", ")}
        featured={lesson.featured}
        draft={lesson.draft}
        kind={lesson.kind}
        course={lesson.course}
        blocks={lesson.blocks}
      />
    </div>
  );
}
