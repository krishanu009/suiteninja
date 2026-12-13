import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="app-layout py-10 text-sm text-muted-foreground">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-6">
        <p>
          © {new Date().getFullYear()}{" "}
          <Link href={site.authorPage} className="hover:text-accent">
            {site.author}
          </Link>
        </p>
        <Link href="/rss.xml" className="hover:text-accent">
          RSS
        </Link>
        {site.socials.map((social) => (
          <a
            key={social.href}
            href={social.href}
            className="hover:text-accent"
            rel="me noopener noreferrer"
          >
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
