import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import Logo from "@/components/Logo";
import { CATEGORIES } from "@/lib/categories";
import { SOCIAL_LINKS, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "All Tools" },
  { href: "/about", label: "About" },
  { href: "/releases", label: "Changelog" },
  { href: "/contact", label: "Contact" },
] as const;

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;

function SocialIcon({ icon }: { icon: "x" | "linkedin" }) {
  if (icon === "x") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function SiteFooter() {
  const firstHalf = CATEGORIES.slice(0, 4);
  const secondHalf = CATEGORIES.slice(4);

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-stone-600">
              Fast, privacy-first browser utilities for PDFs, images, SEO, code, math, and everyday business documents.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-3 py-1.5 text-xs font-medium text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Processed locally in your browser
            </div>
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-600 transition hover:border-stone-300 hover:bg-white hover:text-stone-950"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-900">Popular Hubs</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {firstHalf.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/categories/${c.slug}`} className="text-stone-600 transition hover:text-blue-700">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-900">More Tools</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {secondHalf.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/categories/${c.slug}`} className="text-stone-600 transition hover:text-blue-700">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-900">Platform</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-stone-600 transition hover:text-blue-700">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-900">Legal & Support</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-stone-600 transition hover:text-blue-700">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="https://ko-fi.com/toolkitpro_org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-600 transition hover:text-blue-700"
                  >
                    Support ToolkitPro
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-200/80 bg-stone-50/70 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-500 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-stone-800">{SITE_NAME}</span> ({SITE_DOMAIN}). All rights reserved.
          </p>
          <p>Free browser-native utilities · Zero file uploads</p>
        </div>
      </div>
    </footer>
  );
}