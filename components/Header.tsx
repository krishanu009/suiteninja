"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { SearchDialog } from "@/components/SearchDialog";
import { courses } from "@/lib/courses";
import { site } from "@/lib/site";

type SearchPost = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
};

const links = [
  { href: "/blogs", label: "Blogs", match: ["/blogs", "/posts"] },
  { href: "/stories", label: "Stories", match: ["/stories"] },
  { href: "/about", label: "About", match: ["/about"] },
];

function matches(pathname: string, prefixes: string[]) {
  return prefixes.some((href) => pathname === href || pathname.startsWith(`${href}/`));
}

function isPostDetail(pathname: string) {
  return (
    /^\/posts\/(?!page(?:\/|$))[^/]+$/.test(pathname) ||
    /^\/stories\/[^/]+$/.test(pathname)
  );
}

export function Header({ posts }: { posts: SearchPost[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isPostDetail(pathname)) {
      sessionStorage.setItem("backUrl", pathname);
    }
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleTheme() {
    const next = (theme ?? "dark") === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    setTheme(next);
  }

  return (
    <header className="app-layout relative z-30 flex flex-col items-center justify-between sm:flex-row">
      <div className="relative flex w-full items-baseline justify-between border-b border-border py-4 sm:items-center sm:py-6">
        <Link
          href="/"
          className="absolute py-1 text-xl leading-8 font-semibold whitespace-nowrap sm:static sm:text-2xl sm:leading-none"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex w-full flex-col items-center sm:ms-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="self-end p-2 sm:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-items"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          <ul
            id="menu-items"
            className={`${menuOpen ? "grid" : "hidden"} mt-4 w-full max-w-xs grid-cols-2 place-content-center gap-2 sm:mt-0 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:gap-x-5 [&>li>a]:px-2 [&>li>a]:py-1 [&>li>a]:text-center [&>li>a]:font-medium [&>li>a]:hover:text-accent`}
          >
            <li className="group relative col-span-2 sm:h-8 sm:before:absolute sm:before:top-full sm:before:left-0 sm:before:z-40 sm:before:h-3 sm:before:w-56 sm:before:content-['']">
              <Link
                href="/courses"
                className={`block ${matches(pathname, ["/courses"]) ? "active-nav" : ""}`}
                aria-current={matches(pathname, ["/courses"]) ? "page" : undefined}
              >
                Courses
              </Link>
              <div className="course-menu mt-2 sm:absolute sm:top-full sm:left-0 sm:z-40 sm:mt-0 sm:w-56 sm:pt-2 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                <ul className="rounded-md border border-border bg-background p-1 shadow-lg">
                  {courses.map((course) => (
                    <li key={course.slug}>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="block rounded px-2 py-1.5 text-left hover:bg-muted hover:text-accent"
                      >
                        {course.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            {links.map((link) => {
              const active = matches(pathname, link.match);
              return (
                <li key={link.href} className="col-span-2 sm:h-8">
                  <Link
                    href={link.href}
                    className={`block ${active ? "active-nav" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="col-span-2 sm:h-8">
              <Link
                href="/archives"
                aria-label="Archives"
                title="Archives"
                className={`relative inline-flex h-full w-full items-center justify-center sm:w-auto ${matches(pathname, ["/archives"]) ? "active-nav" : ""}`}
              >
                <ArchiveIcon className="hidden sm:block" />
                <span className="sm:sr-only">Archives</span>
              </Link>
            </li>
            <li className="col-span-1 flex items-center justify-center">
              <button type="button" aria-label="Search" className="relative size-8 hover:text-accent" onClick={() => setSearchOpen(true)}>
                <SearchIcon />
              </button>
            </li>
            <li className="col-span-1 flex items-center justify-center">
              <button
                type="button"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                className="relative size-8 hover:text-accent"
                onClick={toggleTheme}
              >
                {theme === "light" ? <MoonIcon /> : <SunIcon />}
              </button>
            </li>
          </ul>
        </nav>
      </div>
      <SearchDialog posts={posts} open={searchOpen} onClose={closeSearch} />
    </header>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-auto size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-auto size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M16 3.5A8.5 8.5 0 1 0 20.5 13 7 7 0 0 1 16 3.5Z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-auto size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function ArchiveIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-6 ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 7h16v12H4z" />
      <path d="M3 7V5h18v2M10 11h4" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
