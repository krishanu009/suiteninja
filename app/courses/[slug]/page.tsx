import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DottedCard } from "@/components/DottedCard";
import { SectionHero } from "@/components/SectionHero";
import { getCourse, courses } from "@/lib/courses";
import { getCourseLessons } from "@/lib/posts";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

type CoursePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found" };
  return {
    title: course.title,
    description: course.description,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const lessons = getCourseLessons(course.slug);

  return (
    <div>
      <SectionHero title={course.title} lede={course.description} />
      <div className="index-grid">
        {lessons.map((lesson) => (
          <DottedCard
            key={lesson.slug}
            href={`/posts/${lesson.slug}`}
            transitionName={`post-${lesson.slug}`}
            title={lesson.title}
            description={lesson.description}
            action="Read lesson"
          />
        ))}
      </div>
    </div>
  );
}
