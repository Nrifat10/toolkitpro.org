import { ALL_TOOLS } from "@/data/tools";
import { CATEGORIES, type CategorySlug } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ToolsDirectory } from "@/components/tools/ToolsDirectory";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: `All Tools (${ALL_TOOLS.length}+ Free Online Utilities)`,
  description: `Browse and search all ${ALL_TOOLS.length} free browser tools on ${SITE_NAME}: PDF, image, SEO, developer, text, calculators, converters, and business generators.`,
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: `All ${ALL_TOOLS.length}+ Free Online Tools | ${SITE_NAME}`,
    description:
      "Fast, private browser utilities for PDF, Image, SEO, code, math, and business documents—no sign-up required.",
    url: "/tools",
    siteName: SITE_NAME,
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Tool Directory`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `All Tools — ${ALL_TOOLS.length}+ Free Utilities | ${SITE_NAME}`,
    description: "Fast, private online tools for PDF, images, SEO, code, and more.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function AllToolsPage({
  searchParams,
}: {
  searchParams: { category?: string; q?: string };
}) {
  const validCat = CATEGORIES.some((c) => c.slug === searchParams.category)
    ? (searchParams.category as CategorySlug)
    : undefined;
  const q = typeof searchParams.q === "string" ? searchParams.q : "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
          All tools
        </h1>
        <p className="mt-2.5 text-base text-stone-600">
          Search across {ALL_TOOLS.length} free utilities or filter by category. Every tool runs privately in your browser.
        </p>
      </div>

      <ToolsDirectory initialCategory={validCat} initialQuery={q} />
    </div>
  );
}