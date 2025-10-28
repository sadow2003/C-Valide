"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const tabs = [
  { label: "Profile", href: "/Accomplis" },
  { label: "Projects", href: "/Accomplis/Project" },
  { label: "Certification", href: "/Accomplis/certifications" },
  { label: "Formation", href: "/Accomplis/Formation" },
  { label: "Experience", href: "/Accomplis/Experience" },
  { label: "Competence", href: "/Accomplis/competence" },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50"
    >
      <div className="mx-auto max-w-6xl px-4">
        <ul className="flex gap-1 overflow-x-auto py-2 no-scrollbar">
          {tabs.map((t) => {
            const active =
              pathname === t.href ||
              (t.href !== "/" && pathname?.startsWith(t.href));
            return (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className={[
                    "inline-block rounded-full px-4 py-2 text-sm transition",
                    active
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-100",
                  ].join(" ")}
                  aria-current={active ? "page" : undefined}
                >
                  {t.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
