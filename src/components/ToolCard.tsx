import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolDef } from "@/lib/types";
import { categoryMap } from "@/lib/categories";
import { ToolIcon } from "./ToolIcon";

export function ToolCard({
  tool,
  showCategory = false,
}: {
  tool: ToolDef;
  showCategory?: boolean;
}) {
  const cat = categoryMap[tool.category];
  const badge = tool.badge;

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white p-5 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border} transition-transform duration-200 group-hover:scale-105`}
        >
          <ToolIcon name={tool.icon} className="h-[19px] w-[19px]" />
        </div>

        <div className="flex items-center gap-1.5">
          {showCategory ? (
            <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
              {cat.navLabel}
            </span>
          ) : null}
          {badge === "HOT" ? (
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 ring-1 ring-inset ring-blue-200/70">
              Popular
            </span>
          ) : badge === "NEW" ? (
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200/70">
              New
            </span>
          ) : null}
          <ArrowUpRight
            className="h-4 w-4 text-stone-400 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-stone-700 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
      </div>

      <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-stone-900 transition-colors group-hover:text-blue-700">
        {tool.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-stone-600">
        {tool.shortDescription}
      </p>
    </Link>
  );
}