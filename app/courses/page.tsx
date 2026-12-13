import type { Metadata } from "next";
import { DottedCard } from "@/components/DottedCard";
import { SectionHero } from "@/components/SectionHero";
import { courses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Courses",
  description: "Structured courses on NetSuite—accounting for developers and SuiteScript.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <div>
      <SectionHero title="Courses" />
      <div className="index-grid">
        {courses.map((course) => (
          <DottedCard
            key={course.slug}
            href={`/courses/${course.slug}`}
            title={course.title}
            description={course.description}
            action="Open course"
          />
        ))}
      </div>
    </div>
  );
}
