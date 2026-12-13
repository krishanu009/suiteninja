import { CopyCodeEnhancer } from "@/components/CopyCodeEnhancer";
import { ExerciseHost } from "@/components/ExerciseHost";
import { renderMarkdown } from "@/lib/markdown";

export async function PostBody({ content }: { content: string }) {
  const html = await renderMarkdown(content);

  return (
    <div className="post-body">
      <ExerciseHost html={html} />
      <CopyCodeEnhancer />
    </div>
  );
}
