import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminEnabled } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  if (!adminEnabled()) notFound();

  return (
    <div className="admin-shell">
      <p className="admin-banner">Local editor. It stays off unless this machine turns it on.</p>
      <nav className="admin-nav">
        <Link href="/admin">Lessons</Link>
        <Link className="admin-new" href="/admin/new">New lesson</Link>
        <Link href="/blogs">View the site</Link>
      </nav>
      {children}
    </div>
  );
}
