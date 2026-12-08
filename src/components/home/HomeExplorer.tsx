"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock, Search, Star, X } from "lucide-react";
import { ALL_TOOLS, getPopularTools, getToolBySlug, getToolsByCategory } from "@/data/tools";
import { CATEGORIES, categoryMap, type CategorySlug } from "@/lib/categories";
import { useToolPreferences } from "@/lib/tool-storage";
import { ToolCard } from "@/components/ToolCard";
import { ToolIcon } from "@/components/ToolIcon";

const QUICK_LAUNCH = [
  { slug: "pdf-merger", label: "Merge PDF" },
  { slug: "image-compressor", label: "Compress Image" },
  { slug: "json-formatter", label: "JSON Formatter" },
  { slug: "invoice-generator", label: "Invoice Generator" },
  { slug: "serp-snippet-preview", label: "SERP Preview" },
  { slug: "word-counter", label: "Word Counter" },
];

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return ALL_TOOLS.filter((t) => {
      const hay = `${t.name} ${t.slug.replace(/-/g, " ")} ${t.shortDescription} ${t.keywords.join(" ")} ${t.category}`.toLowerCase();
      return terms.every((term) => hay.includes(term));
    }).slice(0, 7);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matches.length > 0) {
      router.push(`/tools/${matches[0].slug}`);
    } else if (query.trim()) {
      router.push(`/tools?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <label htmlFor="hero-tool-search" className="sr-only">
          Search 126 online tools
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
          aria-hidden="true"
        />
        <input
          id="hero-tool-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 160)}
          placeholder="Search any tool — PDF merger, JSON formatter, BMI, invoice…"
          className="w-full rounded-2xl border border-stone-300/90 bg-white py-4 pl-12 pr-28 text-[15px] text-stone-900 shadow-card transition placeholder:text-stone-400 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10"
          autoComplete="off"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-24 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Search
        </button>

        {focused && query.trim().length > 0 ? (
          <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-card-hover">
            {matches.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-stone-500">
                No exact match for &ldquo;{query}&rdquo;.{" "}
                <Link
                  href={`/tools?q=${encodeURIComponent(query.trim())}`}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Browse all tools
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-stone-100 p-1.5">
                {matches.map((t) => {
                  const cat = categoryMap[t.category];
                  return (
                    <li key={t.slug}>
                      <Link
                        href={`/tools/${t.slug}`}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-stone-50"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border}`}
                        >
                          <ToolIcon name={t.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-stone-900">{t.name}</span>
                            <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600">
                              {cat.navLabel}
                            </span>
                          </div>
                          <p className="truncate text-xs text-stone-500">{t.shortDescription}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ) : null}
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-medium text-stone-500">Popular:</span>
        {QUICK_LAUNCH.map((item) => (
          <Link
            key={item.slug}
            href={`/tools/${item.slug}`}
            className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-950"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function PersonalQuickBar() {
  const { recent, favorites } = useToolPreferences();

  const items = useMemo(() => {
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

  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6" aria-label="Your recent and saved tools">
      <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-subtle sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-stone-400" aria-hidden="true" />
            <h2 className="font-display text-sm font-semibold text-stone-900">Your workspace</h2>
          </div>
          <span className="text-xs text-stone-500">Saved locally in this browser</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {items.map(({ tool, kind }) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50/80 px-3 py-2 text-xs font-semibold text-stone-800 transition hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-800"
            >
              {kind === "fav" ? (
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
              ) : (
                <ToolIcon name={tool.icon} className="h-3.5 w-3.5 text-stone-500" />
              )}
              {tool.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InteractiveToolExplorer() {
  const [activeTab, setActiveTab] = useState<"popular" | CategorySlug>("popular");

  const visibleTools = useMemo(() => {
    if (activeTab === "popular") return getPopularTools().slice(0, 12);
    return getToolsByCategory(activeTab);
  }, [activeTab]);

  const activeCategory = activeTab === "popular" ? null : categoryMap[activeTab];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-labelledby="explore-heading">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="explore-heading" className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
            Explore by workflow
          </h2>
          <p className="mt-1.5 text-sm text-stone-600 sm:text-base">
            Switch categories instantly or jump into a full category hub.
          </p>
        </div>
        <Link
          href={activeCategory ? `/categories/${activeCategory.slug}` : "/tools"}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
        >
          {activeCategory ? `Open ${activeCategory.label} hub` : `Browse all ${ALL_TOOLS.length} tools`}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category Switcher Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("popular")}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition ${
            activeTab === "popular"
              ? "bg-stone-900 text-white shadow-subtle"
              : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
          }`}
        >
          Popular
          <span
            className={`rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${
              activeTab === "popular" ? "bg-white/15 text-white" : "bg-stone-100 text-stone-500"
            }`}
          >
            12
          </span>
        </button>

        {CATEGORIES.map((cat) => {
          const count = getToolsByCategory(cat.slug).length;
          const active = activeTab === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveTab(cat.slug)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition ${
                active
                  ? "bg-stone-900 text-white shadow-subtle"
                  : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${active ? "bg-blue-400" : cat.accent.dot}`} />
              {cat.navLabel}
              <span
                className={`rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${
                  active ? "bg-white/15 text-white" : "bg-stone-100 text-stone-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {activeCategory ? (
        <p className="mt-4 text-sm text-stone-600">{activeCategory.description}</p>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} showCategory={activeTab === "popular"} />
        ))}
      </div>
    </section>
  );
}
