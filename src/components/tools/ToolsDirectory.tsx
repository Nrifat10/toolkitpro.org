"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ALL_TOOLS, getToolsByCategory } from "@/data/tools";
import { CATEGORIES, type CategorySlug } from "@/lib/categories";
import { ToolCard } from "@/components/ToolCard";

export function ToolsDirectory({
  initialCategory,
  initialQuery = "",
}: {
  initialCategory?: CategorySlug;
  initialQuery?: string;
}) {
  const [category, setCategory] = useState<CategorySlug | "all">(initialCategory ?? "all");
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const base = category === "all" ? ALL_TOOLS : getToolsByCategory(category);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    const terms = q.split(/\s+/).filter(Boolean);
    return base.filter((t) => {
      const hay = `${t.name} ${t.slug.replace(/-/g, " ")} ${t.shortDescription} ${t.keywords.join(" ")} ${t.category}`.toLowerCase();
      return terms.every((term) => hay.includes(term));
    });
  }, [category, query]);

  return (
    <div>
      {/* Search + Category Controls */}
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-subtle sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name, format, or keyword…"
            aria-label="Filter tools"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 transition focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-blue-600/10"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              category === "all"
                ? "bg-stone-900 text-white"
                : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
            }`}
          >
            All ({ALL_TOOLS.length})
          </button>
          {CATEGORIES.map((c) => {
            const count = getToolsByCategory(c.slug).length;
            const active = category === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-stone-900 text-white"
                    : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-blue-400" : c.accent.dot}`} />
                {c.navLabel}
                <span className={active ? "text-stone-300" : "text-stone-400"}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-stone-600">
        <p>
          Showing <strong className="font-semibold text-stone-900 tabular-nums">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "tool" : "tools"}
          {category !== "all" ? ` in ${CATEGORIES.find((c) => c.slug === category)?.label}` : ""}
          {query.trim() ? ` matching “${query.trim()}”` : ""}
        </p>
        {(category !== "all" || query) ? (
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white px-6 py-14 text-center">
          <p className="font-display text-base font-semibold text-stone-900">No matching tools found</p>
          <p className="mt-1 text-sm text-stone-500">
            Try clearing your search or switching to a different category.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((t) => (
            <ToolCard key={t.slug} tool={t} showCategory={category === "all"} />
          ))}
        </div>
      )}
    </div>
  );
}
