import Link from "next/link";

export function Pagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const previous = page > 1 ? hrefFor(page - 1) : undefined;
  const next = page < totalPages ? hrefFor(page + 1) : undefined;

  return (
    <nav className="mt-8 mb-4 flex items-center justify-center gap-4" aria-label="Pagination">
      {previous ? (
        <Link href={previous} className="inline-flex items-center gap-1 hover:text-accent" aria-label="Go to previous page">
          <Arrow direction="left" />
          Prev
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 opacity-50" aria-disabled="true">
          <Arrow direction="left" />
          Prev
        </span>
      )}
      <span>
        {page} / {totalPages}
      </span>
      {next ? (
        <Link href={next} className="inline-flex items-center gap-1 hover:text-accent" aria-label="Go to next page">
          Next
          <Arrow direction="right" />
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 opacity-50" aria-disabled="true">
          Next
          <Arrow direction="right" />
        </span>
      )}
    </nav>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      {direction === "left" ? <path d="M15 6 9 12l6 6" /> : <path d="m9 6 6 6-6 6" />}
    </svg>
  );
}
