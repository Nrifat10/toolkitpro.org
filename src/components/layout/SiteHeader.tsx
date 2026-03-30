"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import { ALL_TOOLS } from "@/data/tools";
import Logo from "@/components/Logo";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "All Tools" },
  ...CATEGORIES.map((c) => ({ href: `/categories/${c.slug}`, label: c.navLabel })),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function matchesPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    return ALL_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.slug.includes(s) ||
        t.keywords.some((k) => k.includes(s)),
    ).slice(0, 8);
  }, [q]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        
        {/* --- Logo Section --- */}
        <Link href="/" className="transition-transform active:scale-95">
          <Logo />
        </Link>
        {/* ---------------------------- */}

        <div className="relative order-3 w-full md:order-none md:max-w-md md:flex-1">
          <label htmlFor="tool-search" className="sr-only">
            Search tools
          </label>
          <input
            id="tool-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 125+ tools…"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-sm outline-none ring-sky-500/30 transition placeholder:text-slate-400 focus:border-sky-300 focus:bg-white focus:ring-2"
            autoComplete="off"
          />
          {results.length > 0 ? (
            <ul className="absolute z-[60] mt-2 max-h-80 w-full overflow-auto rounded-xl border border-slate-200 bg-white py-2 shadow-xl ring-1 ring-black/5">
              {results.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="flex px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
                    onClick={() => setQ("")}
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 pt-2 md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:pt-0`}
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                matchesPath(pathname, item.href) 
                  ? "bg-sky-50 text-sky-700 ring-1 ring-sky-100" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          
          {/* --- Ko-fi Support Button Start --- */}
          <a
            href="https://ko-fi.com/toolkitpro_org"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#FF5E5B] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#ff4a47] hover:shadow-md md:ml-2 md:mt-0"
            onClick={() => setOpen(false)}
          >
            ☕ Support
          </a>
          {/* --- Ko-fi Support Button End --- */}

        </nav>
      </div>
    </header>
  );
}