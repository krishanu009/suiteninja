export const author = {
  name: "Krishanu",
  role: "Senior Developer",
  company: "Beyond Cloud Consulting",
  companyUrl: "https://www.linkedin.com/company/beyond-cloud-consulting/",
  email: "krishanudeb58@gmail.com",
  image: "/images/krishanu.jpg",
  imageAlt: "Portrait of Krishanu",
  page: "/about",
  bio: [
    "I'm a Senior Developer working at the intersection of NetSuite, full-stack engineering, and AI. I build systems that connect business processes with technology from ERP customizations and integrations to finance automation, logistics, and AI-powered applications.",
    "My interests go beyond making things work. I like understanding why they're built a certain way, how the pieces fit together, and what happens when they encounter real-world complexity.",
    "This blog is where I document ideas, experiments, technical deep dives, and lessons from building software. Occasionally, I'll share something that works exactly as intended. More often, I'll share what it took to get there.",
    "Because apparently, making software work is only half the job. The other half is figuring out why it stopped working.",
  ],
};

export type SocialLink = {
  label: string;
  href: string;
  kind: "linkedin" | "github";
};

/** Canonical origin for sitemap, OG, and JSON-LD. Set NEXT_PUBLIC_SITE_URL on Vercel. */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  if (vercelHost) return `https://${vercelHost.replace(/^https?:\/\//, "")}`;
  return "http://localhost:3000";
}

export const site = {
  name: "SuiteNinja",
  title: "SuiteNinja — NetSuite system design",
  description:
    "System design notes for NetSuite: integrations, SuiteScript, record flows, ERP boundaries, and the patterns that hold up in production.",
  url: resolveSiteUrl(),
  author: author.name,
  authorPage: author.page,
  greeting: "SuiteNinja",
  intro: [
    "SuiteNinja is where I write about system design on NetSuite—how records, scripts, and external systems fit together without surprise at go-live.",
    "Posts are practical: architecture sketches, trade-offs, SuiteScript hooks, and the details that matter when you scale a single account or many subsidiaries.",
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/krishanudeb/",
      kind: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/krishanu009",
      kind: "github",
    },
  ] satisfies SocialLink[],
};

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}