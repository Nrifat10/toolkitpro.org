"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Clock, Search, Star, X } from "lucide-react";
import { ALL_TOOLS, getPopularTools, getToolBySlug, getToolsByCategory } from "@/data/tools";
import { CATEGORIES, categoryMap, type CategorySlug } from "@/lib/categories";
import { useToolPreferences } from "@/lib/tool-storage";
import { ToolCard } from "@/components/ToolCard";
import { ToolIcon } from "@/components/ToolIcon";

type TabKey = "all" | "popular" | CategorySlug;

export function InstantToolGrid() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [query, setQuery] = useState("");
  const { recent, favorites } = useToolPreferences();

  const quickPersonal = useMemo(() => {
    const favList = favorites
      .map((s) => ({ slug: s, kind: "fav" as const, tool: getToolBySlug(s) }))
      .filter((x): x is { slug: string; kind: "fav"; tool: NonNullable<ReturnType<typeof getToolBySlug>> } => Boolean(x.tool));
    const seen = new Set(favList.map((x) => x.slug));
    const recList = recent
      .filter((s) => !seen.has(s))
      .map((s) => ({ slug: s, kind: "recent" as const, tool: getToolBySlug(s) }))
      .filter((x): x is { slug: string; kind: "recent"; tool: NonNullable<ReturnType<typeof getToolBySlug>> } => Boolean(x.tool));
    return [...favList, ...recList].slice(0, 6);
  }, [recent, favorites]);

  const tools = useMemo(() => {
    let base =
      activeTab === "all"
        ? ALL_TOOLS
        : activeTab === "popular"
        ? getPopularTools()
        : getToolsByCategory(activeTab);

    const q = query.trim().toLowerCase();
    if (q) {
      const terms = q.split(/\s+/).filter(Boolean);
      base = base.filter((t) => {
        const hay = `${t.name} ${t.slug.replace(/-/g, " ")} ${t.shortDescription} ${t.keywords.join(" ")} ${t.category}`.toLowerCase();
        return terms.every((term) => hay.includes(term));
      });
    }
    return base;
  }, [activeTab, query]);

  const activeCategory =
    activeTab !== "all" && activeTab !== "popular" ? categoryMap[activeTab] : null;

  return (
    <section className="mx-auto max-w-[1400px] px-4 pb-12 pt-6 sm:px-6 sm:pt-8" aria-label="All online tools">
      {/* Ultra-compact iLovePDF-style Heading Strip (No giant hero!) */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-950 sm:text-3xl">
          Every tool you need in one place
        </h1>
        <p className="mt-1.5 text-sm text-stone-600 sm:text-[15px]">
          {ALL_TOOLS.length} free browser tools for PDF, images, SEO, code, calculators &amp; business — 100% local &amp; private.
        </p>
      </div>

      {/* Saved / Recent single-line strip (only shown once user interacts) */}
      {quickPersonal.length > 0 ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 mr-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Recent:
          </span>
          {quickPersonal.map(({ tool, kind }) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-800 transition hover:border-[#E5322D] hover:text-[#E5322D]"
            >
              {kind === "fav" ? (
                <Star className="h-3 w-3 fill-amber-400 text-amber-500" aria-hidden="true" />
              ) : (
                <ToolIcon name={tool.icon} className="h-3 w-3 text-stone-400" />
              )}
              {tool.name}
            </Link>
          ))}
        </div>
      ) : null}

      {/* Filter Pills + Inline Instant Filter */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === "all"
                ? "bg-stone-900 text-white shadow-subtle"
                : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
            }`}
          >
            All ({ALL_TOOLS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("popular")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === "popular"
                ? "bg-[#E5322D] text-white shadow-subtle"
                : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
            }`}
          >
            Popular
          </button>
          {CATEGORIES.map((c) => {
            const active = activeTab === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setActiveTab(c.slug)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-stone-900 text-white shadow-subtle"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white" : c.accent.dot}`} />
                {c.navLabel}
              </button>
            );
          })}
        </div>

        {/* Inline Quick Filter Input */}
        <div className="relative mx-auto w-full max-w-[230px] shrink-0 lg:mx-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools…"
            aria-label="Filter tools on homepage"
            className="w-full rounded-full border border-stone-200 bg-white py-2 pl-9 pr-8 text-xs font-medium text-stone-900 placeholder:text-stone-400 shadow-subtle transition focus:border-[#E5322D] focus:outline-none focus:ring-2 focus:ring-red-500/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-stone-400 hover:text-stone-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Optional Category Hub Link */}
      {activeCategory ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
          <span>{activeCategory.description}</span>
          <Link
            href={`/categories/${activeCategory.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-[#E5322D] hover:underline"
          >
            Open {activeCategory.label} hub
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : null}

      {/* Immediate Iconic 5-Column iLovePDF-Style Tool Grid */}
      {tools.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white py-12 text-center">
          <p className="font-display text-base font-bold text-stone-900">No tools match &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTab("all");
            }}
            className="mt-3 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
          >
            Show all tools
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {tools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              showCategory={activeTab === "all" || activeTab === "popular"}
            />
          ))}
        </div>
      )}
    </section>
  );
}
