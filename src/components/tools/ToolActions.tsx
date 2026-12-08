"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Share2, Star } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { recordRecentTool, useToolPreferences } from "@/lib/tool-storage";

export function ToolActions({ slug, title }: { slug: string; title: string }) {
  const url = `${SITE_URL}/tools/${slug}`;
  const [copied, setCopied] = useState(false);
  const { isFavorite, toggleFavorite } = useToolPreferences();
  const saved = isFavorite(slug);

  useEffect(() => {
    recordRecentTool(slug);
  }, [slug]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  const share = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: title, url });
        return;
      } catch {
        /* dismissed */
      }
    }
    void copy();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => toggleFavorite(slug)}
        aria-pressed={saved}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
          saved
            ? "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100/70"
            : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
        }`}
      >
        <Star
          className={`h-3.5 w-3.5 ${saved ? "fill-amber-400 text-amber-500" : "text-stone-400"}`}
          aria-hidden="true"
        />
        {saved ? "Saved" : "Save"}
      </button>

      <button
        type="button"
        onClick={() => void share()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
      >
        <Share2 className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
        Share
      </button>

      <button
        type="button"
        onClick={() => void copy()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
            Copy link
          </>
        )}
      </button>
    </div>
  );
}
