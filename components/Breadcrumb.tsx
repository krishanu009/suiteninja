import Link from "next/link";

export type Crumb = {
  href?: string;
  label: string;
};

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="mt-8 mb-1" aria-label="breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1 font-light">
        <li className="flex items-center gap-x-1">
          <Link href="/" className="opacity-80 hover:opacity-100">
            Home
          </Link>
          <span aria-hidden="true" className="opacity-80">
            »
          </span>
        </li>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-1">
              {last || !item.href ? (
                <span className="opacity-75 capitalize" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="opacity-70 capitalize hover:opacity-100">
                    {item.label}
                  </Link>
                  <span aria-hidden="true" className="opacity-70">
                    »
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
