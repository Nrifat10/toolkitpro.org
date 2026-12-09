import Link from "next/link";
import type { ToolDef } from "@/lib/types";
import { categoryMap, type CategorySlug } from "@/lib/categories";
import { ToolIcon } from "./ToolIcon";

const TILE_ICON_STYLES: Record<CategorySlug, string> = {
  pdf: "bg-[#E5322D] text-white shadow-red-500/20",
  image: "bg-[#F59E0B] text-white shadow-amber-500/20",
  seo: "bg-[#10B981] text-white shadow-emerald-500/20",
  developer: "bg-[#2563EB] text-white shadow-blue-500/20",
  text: "bg-[#0D9488] text-white shadow-teal-500/20",
  calculators: "bg-[#4F46E5] text-white shadow-indigo-500/20",
  converters: "bg-[#0891B2] text-white shadow-cyan-500/20",
  business: "bg-[#1E293B] text-white shadow-slate-500/20",
};

export function ToolCard({
  tool,
  showCategory = false,
}: {
  tool: ToolDef;
  showCategory?: boolean;
}) {
  const cat = categoryMap[tool.category];
  const badge = tool.badge;
  const iconStyle = TILE_ICON_STYLES[tool.category];

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex h-full flex-col rounded-xl border border-stone-200/90 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5322D] focus-visible:ring-offset-2"
    >
      <div className="mb-3.5 flex items-start justify-between gap-2">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-150 group-hover:scale-105 ${iconStyle}`}
        >
          <ToolIcon name={tool.icon} className="h-5 w-5" strokeWidth={2} />
        </div>

        <div className="flex items-center gap-1">
          {badge === "NEW" ? (
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 ring-1 ring-inset ring-emerald-200">
              New
            </span>
          ) : badge === "HOT" ? (
            <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#E5322D] ring-1 ring-inset ring-red-200">
              Popular
            </span>
          ) : null}
          {showCategory && !badge ? (
            <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-500">
              {cat.navLabel}
            </span>
          ) : null}
        </div>
      </div>

      <h3 className="font-display text-[15px] font-bold tracking-[-0.015em] text-stone-900 transition-colors group-hover:text-[#E5322D]">
        {tool.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-stone-600">
        {tool.shortDescription}
      </p>
    </Link>
  );
}