"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { ALL_TOOLS, getToolsByCategory } from "@/data/tools";
import Logo from "@/components/Logo";
import { ToolIcon } from "@/components/ToolIcon";
import { CommandPalette } from "./CommandPalette";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCatsOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">
              <Logo />
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
              <Link
                href="/tools"
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(pathname, "/tools")
                    ? "bg-stone-100 text-stone-950"
                    : "text-stone-600 hover:bg-stone-100/70 hover:text-stone-950"
                }`}
              >
                All Tools
              </Link>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setCatsOpen((v) => !v)}
                  aria-expanded={catsOpen}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    pathname.startsWith("/categories") || catsOpen
                      ? "bg-stone-100 text-stone-950"
                      : "text-stone-600 hover:bg-stone-100/70 hover:text-stone-950"
                  }`}
                >
                  Categories
                  <ChevronDown
                    className={`h-4 w-4 text-stone-400 transition-transform duration-150 ${catsOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {catsOpen ? (
                  <div className="absolute left-0 top-full mt-2 w-[540px] rounded-2xl border border-stone-200 bg-white p-3 shadow-card-hover">
                    <div className="grid grid-cols-2 gap-1.5">
                      {CATEGORIES.map((c) => {
                        const count = getToolsByCategory(c.slug).length;
                        return (
                          <Link
                            key={c.slug}
                            href={`/categories/${c.slug}`}
                            onClick={() => setCatsOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-stone-50"
                          >
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${c.accent.bg} ${c.accent.text} ${c.accent.border}`}
                            >
                              <ToolIcon name={c.icon} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-semibold text-stone-900 group-hover:text-blue-700">
                                  {c.label}
                                </span>
                                <span className="text-[11px] text-stone-400 tabular-nums">{count}</span>
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-stone-500">{c.description}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              <Link
                href="/about"
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(pathname, "/about")
                    ? "bg-stone-100 text-stone-950"
                    : "text-stone-600 hover:bg-stone-100/70 hover:text-stone-950"
                }`}
              >
                About
              </Link>
              <Link
                href="/contact"
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(pathname, "/contact")
                    ? "bg-stone-100 text-stone-950"
                    : "text-stone-600 hover:bg-stone-100/70 hover:text-stone-950"
                }`}
              >
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="group flex items-center gap-2.5 rounded-xl border border-stone-200 bg-stone-50/90 px-3 py-2 text-sm text-stone-500 transition hover:border-stone-300 hover:bg-white hover:text-stone-800 sm:w-64"
              aria-label="Search tools"
            >
              <Search className="h-4 w-4 shrink-0 text-stone-400 group-hover:text-stone-600" />
              <span className="hidden flex-1 text-left text-[13px] sm:inline">
                Search {ALL_TOOLS.length} tools…
              </span>
              <kbd className="hidden rounded-md border border-stone-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-stone-500 sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition hover:bg-stone-50 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 md:hidden">
            <nav className="space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100"
              >
                Home
              </Link>
              <Link
                href="/tools"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100"
              >
                All Tools ({ALL_TOOLS.length})
              </Link>
              <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/categories/${c.slug}`}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-100"
                  >
                    <span className={`h-2 w-2 rounded-full ${c.accent.dot}`} />
                    {c.navLabel}
                  </Link>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-1 border-t border-stone-100 pt-3">
                <Link
                  href="/about"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
                >
                  Contact
                </Link>
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}