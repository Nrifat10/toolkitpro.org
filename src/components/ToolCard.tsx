import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolDef } from "@/lib/types";
import { categoryMap, type CategorySlug } from "@/lib/categories";
import { ToolIcon } from "./ToolIcon";

const TILE_ICON_STYLES: Record<CategorySlug, string> = {
  pdf: "bg-gradient-to-br from-[#EF4444] to-[#DC2626] text-white shadow-[0_4px_12px_-2px_rgba(229,50,45,0.38)]",
  image: "bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white shadow-[0_4px_12px_-2px_rgba(217,119,6,0.34)]",
  seo: "bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-[0_4px_12px_-2px_rgba(5,150,105,0.34)]",
  developer: "bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-white shadow-[0_4px_12px_-2px_rgba(37,99,235,0.34)]",
  text: "bg-gradient-to-br from-[#14B8A6] to-[#0D9488] text-white shadow-[0_4px_12px_-2px_rgba(13,148,136,0.34)]",
  calculators: "bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white shadow-[0_4px_12px_-2px_rgba(79,70,229,0.34)]",
  converters: "bg-gradient-to-br from-[#06B6D4] to-[#0891B2] text-white shadow-[0_4px_12px_-2px_rgba(8,145,178,0.34)]",
  business: "bg-gradient-to-br from-[#334155] to-[#0F172A] text-white shadow-[0_4px_12px_-2px_rgba(15,23,42,0.28)]",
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
      className="group relative flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-[0_12px_28px_-10px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5322D] focus-visible:ring-offset-2"
    >
      <div>
        <div className="mb-4 flex items-start justify-between gap-2">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-white/25 transition-transform duration-200 group-hover:scale-105 ${iconStyle}`}
          >
            <ToolIcon name={tool.icon} className="h-[21px] w-[21px]" strokeWidth={2} />
          </div>

          <div className="flex items-center gap-1.5">
            {badge === "NEW" ? (
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-inset ring-emerald-200/80">
                New
              </span>
            ) : badge === "HOT" ? (
              <span className="rounded-md bg-red-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5322D] ring-1 ring-inset ring-red-200/80">
                Popular
              </span>
            ) : showCategory ? (
              <span className="rounded-md bg-stone-100/90 px-2 py-0.5 text-[10px] font-semibold text-stone-500">
                {cat.navLabel}
              </span>
            ) : null}
          </div>
        </div>

        <h3 className="font-display text-[15.5px] font-bold leading-snug tracking-[-0.02em] text-stone-900 transition-colors group-hover:text-[#E5322D]">
          {tool.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-stone-600">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[11px] font-semibold text-stone-400">
        <span className="transition-colors group-hover:text-stone-700">Open tool</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5322D]"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}