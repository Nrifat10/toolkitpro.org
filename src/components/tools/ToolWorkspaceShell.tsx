"use client";

import Link from "next/link";
import { ReactNode } from "react";
import type { CategoryDef } from "@/lib/categories";
import { ToolIcon } from "@/components/ToolIcon";

export interface SiblingToolItem {
  slug: string;
  name: string;
  icon?: string;
}

export function ToolWorkspaceShell({
  toolSlug,
  toolName,
  category,
  siblings,
  children,
}: {
  toolSlug: string;
  toolName: string;
  category: CategoryDef;
  siblings: SiblingToolItem[];
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-2 sm:px-6">
      {/* Main Full-Focus Tool Stage (Zero sidebar squeeze, iLovePDF style) */}
      <section aria-label={`${toolName} interactive workspace`}>
        {children}
      </section>

      {/* Compact Horizontal Quick-Switch Strip for Sibling Tools */}
      <nav
        aria-label={`More ${category.label}`}
        className="mt-6 flex flex-wrap items-center justify-center gap-1.5"
      >
        <span className="mr-1 text-xs font-semibold text-stone-400">
          More {category.navLabel}:
        </span>
        {siblings
          .filter((s) => s.slug !== toolSlug)
          .slice(0, 6)
          .map((s) => (
            <Link
              key={s.slug}
              href={`/tools/${s.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#E5322D] hover:text-[#E5322D]"
            >
              <ToolIcon name={s.icon} className="h-3.5 w-3.5 text-stone-400" />
              {s.name}
            </Link>
          ))}
        <Link
          href={`/categories/${category.slug}`}
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#E5322D] hover:underline"
        >
          All {category.navLabel} →
        </Link>
      </nav>
    </div>
  );
}
