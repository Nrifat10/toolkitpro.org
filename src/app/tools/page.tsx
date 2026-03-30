import Link from "next/link";
import { ToolCard } from "@/components/ToolCard";
import { ALL_TOOLS, getToolsByCategory } from "@/data/tools";
import { CATEGORIES } from "@/lib/categories";
import type { CategorySlug } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// --- ১. অল টুলস পেজের জন্য সোশ্যাল মিডিয়া প্রিভিউ এবং ডোমেইন ফিক্স ---
export const metadata = {
  metadataBase: new URL(SITE_URL), // bare domain শেয়ারিং ফিক্স করার জন্য
  title: `All Tools — ${ALL_TOOLS.length}+ Free Utilities`,
  description: `Browse every free tool on ${SITE_NAME}: PDF, image, SEO, developer, text, calculators, converters, and business generators.`,
  openGraph: {
    title: `Explore ${ALL_TOOLS.length}+ Free Online Tools | ${SITE_NAME}`,
    description: "Fast, private, and powerful tools for your everyday digital tasks. No sign-up required.",
    url: "/tools", // রিলেটিভ পাথ
    siteName: SITE_NAME,
    images: [
      {
        url: "/opengraph-image.jpg", // .png বদলে .jpg করে দেওয়া হয়েছে
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Tools Preview`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `All Tools — ${ALL_TOOLS.length}+ Free Utilities`,
    description: `Fast and secure tools for PDF, SEO and more.`,
    images: ["/opengraph-image.jpg"], // এখানেও .jpg আপডেট করা হয়েছে
  },
};

export default function AllToolsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const filter = (searchParams.category as CategorySlug | undefined) || undefined;
  const list = filter ? getToolsByCategory(filter) : ALL_TOOLS;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">All tools</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Filter by intent-rich categories. Every URL is stable, crawlable, and interlinked for SEO depth.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <FilterChip href="/tools" active={!filter} label="All" />
        {CATEGORIES.map((c) => (
          <FilterChip key={c.slug} href={`/tools?category=${c.slug}`} active={filter === c.slug} label={c.navLabel} />
        ))}
      </div>

      {/* FIX: text-slate-600 ব্যবহার করা হয়েছে ১০০% অ্যাক্সেসিবিলিটি স্কোরের জন্য */}
      <p className="mt-6 text-sm text-slate-600">
        Showing <strong>{list.length}</strong> tools{filter ? ` in ${filter}` : ""}.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
    </div>
  );
}

function FilterChip({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-md"
          : "border border-slate-200 bg-white text-slate-700 hover:border-violet-200"
      }`}
    >
      {label}
    </Link>
  );
}