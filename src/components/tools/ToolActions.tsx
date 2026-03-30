"use client";

import { useEffect, useState } from "react";
import { SITE_URL } from "@/lib/site";

export function ToolActions({ slug, title }: { slug: string; title: string }) {
  const url = `${SITE_URL}/tools/${slug}`;
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    setBookmarked(typeof window !== "undefined" && document.querySelector(`link[rel=bookmark]`) != null);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy link:", url);
    }
  };

  const bookmark = () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ext = (window as any).sidebar?.addPanel;
      if (ext) {
        ext(title, url, "");
      } else {
        window.alert("Press Ctrl+D (or Cmd+D) to bookmark this tool.");
      }
    } catch {
      window.alert("Use your browser bookmark shortcut for this page.");
    }
    setBookmarked(true);
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: title, url });
      } catch {
        /* dismissed */
      }
    } else {
      void copy();
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={bookmark}
        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:border-violet-200 hover:text-violet-800"
      >
        {bookmarked ? "Bookmark hint sent" : "Bookmark"}
      </button>
      <button
        type="button"
        onClick={() => void share()}
        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:border-violet-200 hover:text-violet-800"
      >
        Share
      </button>
      <button
        type="button"
        onClick={() => void copy()}
        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:border-violet-200 hover:text-violet-800"
      >
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
