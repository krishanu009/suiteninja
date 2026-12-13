import type { Metadata } from "next";
import { Google_Sans_Code } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getPosts } from "@/lib/posts";
import { author, absoluteUrl, site } from "@/lib/site";
import "./globals.css";

const appFont = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-app",
});

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}var root=document.documentElement;root.setAttribute("data-theme",t);root.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.author }],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const posts = getPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    tags: post.tags,
    date: post.updated ?? post.date,
  }));

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    author: {
      "@type": "Person",
      name: site.author,
      url: absoluteUrl(site.authorPage),
      image: absoluteUrl(author.image),
    },
  };

  return (
    <html lang="en" className={`${appFont.variable} h-full overflow-y-scroll`} suppressHydrationWarning>
      <body className="flex min-h-svh flex-col antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <ViewTransition name="site-header" default="none">
          <Header posts={posts} />
        </ViewTransition>
        <main id="main-content" className="app-layout w-full flex-1 pb-8">
          <ViewTransition enter="page-fade" exit="page-fade" default="none">
            {children}
          </ViewTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
