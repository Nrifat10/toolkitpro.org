import Link from "next/link";
import { ToolCard } from "@/components/ToolCard";
import {
  ALL_TOOLS,
  getPopularTools,
  getRecentTools,
  getToolsByCategory,
} from "@/data/tools";
import { CATEGORIES } from "@/lib/categories";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ToolkitPro",
  url: "https://toolkitpro.org",
  description: "125+ free online tools for PDF, SEO, images & more.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://toolkitpro.org/tools?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ToolkitPro: 125+ Free PDF, SEO & Web Tools",
  description: "Free online PDF, image, SEO, developer, text, calculator, and business tools — fast, private, and built for organic search.",
  openGraph: {
    title: `${SITE_NAME} — Your Ultimate Tool Hub`,
    description: `Access ${ALL_TOOLS.length}+ free online tools for PDF, Image, SEO, and more. Fast, secure, and no sign-up required.`,
    url: "/",
    siteName: SITE_NAME,
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Homepage Preview`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Master Utility Hub`,
    description: SITE_TAGLINE,
    images: ["/opengraph-image.jpg"],
  },
};

export default function HomePage() {
  const popular = getPopularTools();
  const recent = getRecentTools(10);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-50 via-white to-violet-50/60">
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-600">toolkitpro.org</p>
            <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              The calm, fast utility hub for everyday work
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-slate-600">{SITE_TAGLINE}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/tools"
                className="inline-flex rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl"
              >
                Browse all tools
              </Link>
              <Link
                href="/categories/pdf"
                className="inline-flex rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:border-violet-200"
              >
                Jump to PDF tools
              </Link>
            </div>
          </div>
        </section>

        <Section title="Popular tools" subtitle="What readers open first on mobile and desktop." tools={popular} />

        {CATEGORIES.map((cat) => (
          <Section
            key={cat.slug}
            title={cat.label}
            subtitle={cat.description}
            tools={getToolsByCategory(cat.slug).slice(0, 8)}
            seeAllHref={`/categories/${cat.slug}`}
          />
        ))}

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 border-t border-slate-200/80">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">All tools</h2>
              <p className="mt-1 text-slate-600">{ALL_TOOLS.length}+ utilities with matching SEO landing pages.</p>
            </div>
            <Link href="/tools" className="text-sm font-semibold text-violet-700 hover:underline">
              View grid →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ALL_TOOLS.slice(0, 24).map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>

        <Section title="Recently added" subtitle="Fresh pages targeting high-intent long-tail queries." tools={recent} />

        <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
          <h2 className="text-center text-xl font-semibold text-slate-900">Why publishers choose {SITE_NAME}</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            <li>— Light theme, high contrast, and card-based layouts that keep AdSense placements predictable.</li>
            <li>— Internal links from every tool to related utilities to reduce orphan pages and boost crawl paths.</li>
            <li>— Client-side workflows where possible for privacy and Core Web Vitals.</li>
          </ul>
        </section>
      </div>
    </>
  );
}

function Section({
  title,
  subtitle,
  tools,
  seeAllHref,
}: {
  title: string;
  subtitle: string;
  tools: typeof ALL_TOOLS;
  seeAllHref?: string;
}) {
  if (!tools.length) return null;
  return (
    <section className="mx-auto max-w-7xl border-t border-slate-200/80 px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="mt-1 max-w-2xl text-slate-600">{subtitle}</p>
        </div>
        {seeAllHref ? (
          <Link href={seeAllHref} className="text-sm font-semibold text-violet-700 hover:underline">
            See all →
          </Link>
        ) : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
    </section>
  );
}