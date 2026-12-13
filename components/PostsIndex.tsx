import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Pagination } from "@/components/Pagination";
import { PostList } from "@/components/PostList";
import { getBlogPosts, paginatePosts, pageCount } from "@/lib/posts";

export function PostsIndex({ page }: { page: number }) {
  const all = getBlogPosts();
  const totalPages = pageCount(all.length);
  if (page < 1 || page > totalPages) notFound();
  const { items } = paginatePosts(all, page);

  return (
    <div>
      <Breadcrumb
        items={[
          {
            label: page > 1 ? `Posts (page ${page})` : "Posts",
          },
        ]}
      />
      <h1 className="mt-6 text-2xl font-semibold tracking-wide">Posts</h1>
      <p className="mt-2 text-muted-foreground">Lessons, newest update first.</p>
      <PostList posts={items} />
      <Pagination
        page={page}
        totalPages={totalPages}
        hrefFor={(nextPage) => (nextPage <= 1 ? "/posts" : `/posts/page/${nextPage}`)}
      />
    </div>
  );
}
