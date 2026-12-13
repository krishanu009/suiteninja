import Link from "next/link";
import { ViewTransition } from "react";

export function DottedCard({
  href,
  title,
  description,
  action,
  transitionName,
}: {
  href: string;
  title: string;
  description: string;
  action: string;
  transitionName?: string;
}) {
  const heading = transitionName ? (
    <ViewTransition name={transitionName} share="morph" default="none">
      <span>{title}</span>
    </ViewTransition>
  ) : (
    title
  );

  return (
    <article className="index-card">
      <h2>
        <Link href={href} className="decoration-dashed underline-offset-4 hover:underline hover:text-accent">
          {heading}
        </Link>
      </h2>
      <p>{description}</p>
      <Link href={href} className="index-card-link">
        {action}
      </Link>
    </article>
  );
}
