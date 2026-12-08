"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { ArrowRight, Maximize2, Minimize2, ShieldCheck } from "lucide-react";
import type { CategoryDef } from "@/lib/categories";
import { ToolIcon } from "@/components/ToolIcon";

export interface SiblingToolItem {
  slug: string;
  name: string;
  icon?: string;
}

export function ToolWorkspaceShell({
  toolSlug,
  toolName,
  category,
  howToSteps,
  siblings,
  children,
}: {
  toolSlug: string;
  toolName: string;
  category: CategoryDef;
  howToSteps: string[];
  siblings: SiblingToolItem[];
  children: ReactNode;
}) {
  const [focusMode, setFocusMode] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Workspace Toolbar */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 font-medium text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Ready · 100% browser-local
          </span>
        </div>

        <button
          type="button"
          onClick={() => setFocusMode((v) => !v)}
          aria-pressed={focusMode}
          className="hidden items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-subtle transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-950 lg:inline-flex"
        >
          {focusMode ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
              Exit focus mode
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
              Focus mode
            </>
          )}
        </button>
      </div>

      {/* Main Studio Grid */}
      <div className={`grid gap-6 ${focusMode ? "grid-cols-1" : "lg:grid-cols-12 lg:items-start"}`}>
        {/* Active Tool Stage */}
        <section
          aria-label={`${toolName} interactive workspace`}
          className={focusMode ? "col-span-1" : "lg:col-span-8 xl:col-span-9"}
        >
          {children}
        </section>

        {/* Smart Desktop Workbench Sidebar */}
        {!focusMode ? (
          <aside className="space-y-4 lg:col-span-4 xl:col-span-3" aria-label="Quick navigation and steps">
            {/* Quick Steps */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-subtle">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-stone-500">
                Quick guide
              </h2>
              <ol className="mt-3.5 space-y-2.5">
                {howToSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5 text-[13px] leading-snug text-stone-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-stone-100 font-mono text-[11px] font-bold text-stone-700">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Category Quick Switcher */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-subtle">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-stone-500">
                  More in {category.navLabel}
                </h2>
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-[11px] font-semibold text-blue-700 hover:underline"
                >
                  See all
                </Link>
              </div>
              <ul className="mt-3 space-y-1">
                {siblings.map((s) => {
                  const active = s.slug === toolSlug;
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/tools/${s.slug}`}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                          active
                            ? "bg-stone-900 text-white"
                            : "text-stone-700 hover:bg-stone-100 hover:text-stone-950"
                        }`}
                      >
                        <ToolIcon
                          name={s.icon}
                          className={`h-4 w-4 shrink-0 ${active ? "text-blue-400" : "text-stone-400 group-hover:text-stone-700"}`}
                        />
                        <span className="flex-1 truncate">{s.name}</span>
                        {!active ? (
                          <ArrowRight className="h-3.5 w-3.5 text-stone-400 opacity-0 transition group-hover:opacity-100" />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Privacy Assurance */}
            <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-4">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-emerald-950">Zero-upload privacy</p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-800/90">
                    Your files and inputs stay on your device. Nothing is sent to or stored on external servers.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
