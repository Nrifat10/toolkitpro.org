"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Clock, Star } from "lucide-react";
import { ALL_TOOLS, getPopularTools, getToolBySlug } from "@/data/tools";
import { CATEGORIES, categoryMap, type CategorySlug } from "@/lib/categories";
import { useToolPreferences } from "@/lib/tool-storage";
import { ToolIcon } from "@/components/ToolIcon";

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const { recent, favorites } = useToolPreferences();

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedCategory("all");
      setActiveIndex(0);
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let pool = ALL_TOOLS;
    if (selectedCategory !== "all") {
      pool = pool.filter((t) => t.category === selectedCategory);
    }
    if (!q) {
      if (selectedCategory !== "all") return pool.slice(0, 12);
      const recentTools = recent
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t));
      const favTools = favorites
        .map((s) => getToolBySlug(s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t));
      const pop = getPopularTools();
      const seen = new Set<string>();
      const combined = [...favTools, ...recentTools, ...pop].filter((t) => {
        if (seen.has(t.slug)) return false;
        seen.add(t.slug);
        return true;
      });
      return combined.slice(0, 10);
    }

    const terms = q.split(/\s+/).filter(Boolean);
    return pool
      .map((t) => {
        const hay = `${t.name} ${t.slug.replace(/-/g, " ")} ${t.shortDescription} ${t.keywords.join(" ")} ${t.category}`.toLowerCase();
        if (!terms.every((term) => hay.includes(term))) return null;
        let score = 0;
        if (t.name.toLowerCase().startsWith(q)) score += 100;
        else if (t.name.toLowerCase().includes(q)) score += 50;
        if (t.keywords.some((k) => k.toLowerCase().includes(q))) score += 25;
        if (t.popular) score += 10;
        return { tool: t, score };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 14)
      .map((x) => x.tool);
  }, [query, selectedCategory, recent, favorites]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedCategory]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        router.push(`/tools/${results[activeIndex].slug}`);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIndex, router, onClose]);

  if (!open) return null;

  const navigate = (slug: string) => {
    router.push(`/tools/${slug}`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-stone-950/40 px-4 pt-[10vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 126 tools (e.g. merge pdf, json, invoice, bmi)..."
            className="w-full bg-transparent text-[15px] text-stone-900 placeholder:text-stone-400 focus:outline-none"
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-stone-200 px-2 py-0.5 text-[11px] font-medium text-stone-500 hover:bg-stone-50"
          >
            ESC
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-stone-100 bg-stone-50/70 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedCategory === "all"
                ? "bg-stone-900 text-white"
                : "bg-white text-stone-600 ring-1 ring-inset ring-stone-200 hover:text-stone-900"
            }`}
          >
            All ({ALL_TOOLS.length})
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setSelectedCategory(c.slug)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                selectedCategory === c.slug
                  ? "bg-stone-900 text-white"
                  : "bg-white text-stone-600 ring-1 ring-inset ring-stone-200 hover:text-stone-900"
              }`}
            >
              {c.navLabel}
            </button>
          ))}
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {!query && selectedCategory === "all" ? (
            <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              {favorites.length || recent.length ? "Quick access & popular" : "Popular tools"}
            </p>
          ) : null}

          {results.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium text-stone-700">No tools match &ldquo;{query}&rdquo;</p>
              <p className="mt-1 text-xs text-stone-500">Try searching by action like &ldquo;compress&rdquo;, &ldquo;convert&rdquo;, or &ldquo;calculate&rdquo;.</p>
            </div>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {results.map((t, idx) => {
                const cat = categoryMap[t.category];
                const isSelected = idx === activeIndex;
                const isFav = favorites.includes(t.slug);
                const isRec = recent.includes(t.slug);
                return (
                  <li key={t.slug} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => navigate(t.slug)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isSelected ? "bg-stone-100" : "hover:bg-stone-50"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border}`}
                      >
                        <ToolIcon name={t.icon} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-stone-900">{t.name}</span>
                          <span className="shrink-0 rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600">
                            {cat.navLabel}
                          </span>
                          {isFav ? <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-label="Saved" /> : null}
                          {!isFav && isRec ? <Clock className="h-3.5 w-3.5 text-stone-400" aria-label="Recent" /> : null}
                        </div>
                        <p className="truncate text-xs text-stone-500">{t.shortDescription}</p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 text-stone-400 transition ${
                          isSelected ? "translate-x-0.5 text-stone-700 opacity-100" : "opacity-0"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-stone-100 bg-stone-50/80 px-4 py-2 text-[11px] text-stone-500">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>ESC Close</span>
          </div>
          <span>100% browser-based</span>
        </div>
      </div>
    </div>
  );
}
