import Link from "next/link";
import { author, site } from "@/lib/site";

export function AuthorLink({ className }: { className?: string }) {
  return (
    <Link href={site.authorPage} className={className ?? "post-author-link"}>
      {author.name}
    </Link>
  );
}