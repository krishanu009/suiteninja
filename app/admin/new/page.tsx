import { PostEditor } from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";

export default function NewLessonPage() {
  return (
    <div>
      <h1 className="mt-6 text-3xl font-semibold">New lesson</h1>
      <PostEditor
        originalSlug=""
        slug=""
        title=""
        description=""
        tags=""
        featured={false}
        draft={true}
        kind="post"
        course="accounting"
        blocks={[{ type: "markdown", text: "" }]}
      />
    </div>
  );
}
