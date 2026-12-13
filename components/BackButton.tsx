"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function BackButton() {
  const [href, setHref] = useState("/");

  useEffect(() => {
    setHref(sessionStorage.getItem("backUrl") || "/");
  }, []);

  return (
    <Link
      id="back-button"
      href={href}
      className="-ms-2 mt-1 mb-2 flex w-fit items-center gap-1 hover:text-foreground/75"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M15 6 9 12l6 6" />
      </svg>
      <span>Go back</span>
    </Link>
  );
}
