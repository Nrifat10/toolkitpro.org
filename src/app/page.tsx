import Link from "next/link";
import { Lock, Smartphone, Zap } from "lucide-react";
import { ALL_TOOLS, getToolsByCategory } from "@/data/tools";
import { CATEGORIES } from "@/lib/categories";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { InstantToolGrid } from "@/components/home/HomeExplorer";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_TAGLINE,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/tools?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  sameAs: [
    "https://x.com/toolkitpro_org",
    "https://www.linkedin.com/company/toolkitpro-org",
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} — 126+ Free Browser Tools for PDF, Image, SEO & Dev`,
  description: SITE_TAGLINE,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: `${SITE_NAME} — Fast, Private Online Tools`,
    description: `Access ${ALL_TOOLS.length}+ free browser utilities for PDF, Image, SEO, code, calculators, and business docs. Zero uploads, zero sign-up.`,
    url: "/",
    siteName: SITE_NAME,
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Free Online Utility Suite`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — 126+ Free Browser Tools`,
    description: SITE_TAGLINE,
    images: ["/opengraph-image.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* Immediate iLovePDF-Style Tool Grid — Zero Hero Bloat */}
      <InstantToolGrid />

      {/* Compact Category Hub Strip + Trust Footer Band */}
      <section className="border-t border-stone-200/80 bg-white py-10" aria-labelledby="trust-heading">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-8">
            <h2 id="trust-heading" className="font-display text-sm font-bold uppercase tracking-wider text-stone-500">
              Browse category hubs
            </h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:border-stone-300 hover:bg-white hover:text-[#E5322D]"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${cat.accent.dot}`} />
                  {cat.label}
                  <span className="text-stone-400 tabular-nums">({getToolsByCategory(cat.slug).length})</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <Lock className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-stone-950">100% private browser processing</h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Files and inputs stay on your device—no server upload queue, no retention, no tracking.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#E5322D]">
                <Zap className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-stone-950">Instant &amp; free — no sign-up</h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Open any of the {ALL_TOOLS.length} tools and get your result immediately with zero watermarks.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-stone-950">Desktop &amp; mobile ready</h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Built for fast drag-and-drop workflows on laptops, tablets, and phones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}