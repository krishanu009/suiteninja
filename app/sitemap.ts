import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { getBlogPosts, getPosts, getStoryPosts, getTags, pageCount, slugify } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const lastPost = posts[0]?.updated ?? posts[0]?.date;

  const staticRoutes = ["", "/posts", "/blogs", "/courses", "/stories", "/tags", "/about", "/archives"].map((path) => ({
    url: absoluteUrl(path || "/"),
    lastModified: lastPost,
  }));

  const postRoutes = posts
    .filter((post) => post.kind !== "story")
    .map((post) => ({
      url: absoluteUrl(`/posts/${post.slug}`),
      lastModified: post.updated ?? post.date,
    }));

  const tagRoutes = getTags().map((tag) => ({
    url: absoluteUrl(`/tags/${slugify(tag.name)}`),
    lastModified: lastPost,
  }));

  const pageRoutes = Array.from({ length: Math.max(0, pageCount(getBlogPosts().length) - 1) }, (_, index) => ({
    url: absoluteUrl(`/posts/page/${index + 2}`),
    lastModified: lastPost,
  }));

  const courseRoutes = courses.map((course) => ({
    url: absoluteUrl(`/courses/${course.slug}`),
    lastModified: lastPost,
  }));

  const storyRoutes = getStoryPosts().map((story) => ({
    url: absoluteUrl(`/stories/${story.slug}`),
    lastModified: story.updated ?? story.date,
  }));

  return [...staticRoutes, ...postRoutes, ...tagRoutes, ...pageRoutes, ...courseRoutes, ...storyRoutes];
}
