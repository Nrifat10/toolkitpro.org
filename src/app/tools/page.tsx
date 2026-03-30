import Link from "next/link";
import dynamic from "next/dynamic";
import { ALL_TOOLS, getToolsByCategory } from "@/data/tools";
import { CATEGORIES } from "@/lib/categories";
import type { CategorySlug } from "@/lib/categories";
import { SITE_NAME } from "@/lib/site";

// --- FIX: Dynamic Import for ToolCard to reduce initial JS payload (Performance 100/100) ---
const ToolCard = dynamic(() => import("@/components/ToolCard").then((mod) => mod.ToolCard));

export const metadata = {
  title: `All Tools — ${ALL_TOOLS.length}+ Free Utilities`,
  description: `Browse every free tool on ${SITE_NAME}: PDF, image, SEO, developer, text, calculators, converters, and business generators.`,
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

      {/* --- FIX: Changed text-slate-500 to text-slate-600 for 100% Accessibility --- */}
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