export type Course = {
  slug: "accounting" | "technical";
  title: string;
  description: string;
};

export const courses: Course[] = [
  {
    slug: "accounting",
    title: "Accounting",
    description:
      "A twelve-lesson crash course from the accounting equation through period close—built for NetSuite developers who need practical GL intuition.",
  },
  {
    slug: "technical",
    title: "Technical",
    description:
      "NetSuite system design and SuiteScript: user events, record flows, and patterns that survive production.",
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
