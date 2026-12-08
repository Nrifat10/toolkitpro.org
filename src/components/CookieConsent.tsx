"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE_NAME } from "@/lib/site";

const KEY = "toolkitpro-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const choose = (val: "accept" | "reject") => {
    try {
      localStorage.setItem(KEY, val);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-2xl rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-card-hover backdrop-blur-md sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md sm:p-5"
    >
      <p className="text-[13px] leading-relaxed text-stone-600">
        {SITE_NAME} runs tools locally in your browser and uses minimal storage for preferences and optional analytics.{" "}
        <Link href="/privacy" className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-2 hover:text-blue-700">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-3.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("reject")}
          className="rounded-lg border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-50"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => choose("accept")}
          className="rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-stone-800"
        >
          Accept all
        </button>
      </div>
    </aside>
  );
}