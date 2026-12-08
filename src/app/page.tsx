import Link from "next/link";
import { ArrowRight, Lock, Smartphone, Zap } from "lucide-react";
import { ALL_TOOLS, getToolsByCategory } from "@/data/tools";
import { CATEGORIES } from "@/lib/categories";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { ToolIcon } from "@/components/ToolIcon";
import {
  HeroSearch,
  InteractiveToolExplorer,
  PersonalQuickBar,
} from "@/components/home/HomeExplorer";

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

const PILLARS = [
  {
    icon: Lock,
    title: "Private by architecture",
    body: "PDF assembly, image compression, hashing, and formatting execute locally inside your browser—your files never touch our servers.",
  },
  {
    icon: Zap,
    title: "Zero wait, zero sign-up",
    body: "Skip account walls, watermarks, and bloated desktop installers. Open a tool, drop your input, and download or copy in seconds.",
  },
  {
    icon: Smartphone,
    title: "Consistent on every screen",
    body: "Clean, keyboard-friendly workspaces engineered for desktop power users and quick mobile fixes alike.",
  },
];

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

      {/* Hero Section */}
      <section className="relative border-b border-stone-200/80 bg-gradient-to-b from-white via-stone-50/40 to-background">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-12 text-center sm:px-6 sm:pb-18 sm:pt-20">
          <h1 className="mx-auto max-w-3xl text-balance font-display text-4xl font-extrabold tracking-[-0.035em] text-stone-950 sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
            Every everyday tool, instant in your browser.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
            {ALL_TOOLS.length} free utilities for PDFs, images, SEO, code, calculators, converters, and business documents. Fast, local processing with no sign-up.
          </p>

          <HeroSearch />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              100% browser-based processing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              {ALL_TOOLS.length} tools across {CATEGORIES.length} categories
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-stone-400" />
              No watermarks or accounts
            </span>
          </div>
        </div>
      </section>

      {/* Personal Recent/Favorites Bar (shows once user uses/bookmarks tools) */}
      <div className="pt-6">
        <PersonalQuickBar />
      </div>

      {/* Interactive Workflow Explorer */}
      <InteractiveToolExplorer />

      {/* Category Hubs Overview Grid (Clean visual directory + strong SEO crawl links) */}
      <section className="border-t border-stone-200/80 bg-white py-16" aria-labelledby="categories-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 id="categories-heading" className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              Eight focused toolboxes
            </h2>
            <p className="mt-2 text-sm text-stone-600 sm:text-base">
              Each hub groups related utilities so you can finish multi-step workflows in one place.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const catTools = getToolsByCategory(cat.slug);
              return (
                <div
                  key={cat.slug}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-stone-50/40 p-5 transition hover:border-stone-300 hover:bg-white hover:shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border}`}
                      >
                        <ToolIcon name={cat.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-stone-600 ring-1 ring-inset ring-stone-200 tabular-nums">
                        {catTools.length} tools
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-stone-950">
                      <Link href={`/categories/${cat.slug}`} className="hover:text-blue-700">
                        {cat.label}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600">{cat.description}</p>

                    <ul className="mt-4 space-y-1.5 border-t border-stone-200/70 pt-3.5 text-xs">
                      {catTools.slice(0, 4).map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/tools/${t.slug}`}
                            className="inline-flex items-center gap-1.5 text-stone-700 transition hover:text-blue-700"
                          >
                            <span className={`h-1 w-1 rounded-full ${cat.accent.dot}`} />
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/categories/${cat.slug}`}
                    className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
                  >
                    View all {catTools.length} {cat.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why ToolkitPro — Genuine user-first engineering pillars */}
      <section className="border-t border-stone-200/80 py-16" aria-labelledby="pillars-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 id="pillars-heading" className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              Built like a desktop utility, delivered on the web
            </h2>
            <p className="mt-2 text-sm text-stone-600 sm:text-base">
              No pop-up paywalls, no file upload queues, and no clutter between you and the result.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-subtle"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 text-stone-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-stone-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.body}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-900 px-6 py-6 text-white sm:px-8">
            <div>
              <h3 className="font-display text-lg font-bold">Looking for a specific utility?</h3>
              <p className="mt-1 text-sm text-stone-300">
                Browse the complete searchable directory of all {ALL_TOOLS.length} browser tools.
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-stone-950 transition hover:bg-stone-100"
            >
              Open All Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}