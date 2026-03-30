import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import { getToolsByCategory } from "@/data/tools";
import { CATEGORIES, categoryMap, type CategorySlug } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props) {
  const cat = categoryMap[params.slug as CategorySlug];
  if (!cat) return {};
  return {
    title: `${cat.label} — Free Online | ${SITE_NAME}`.slice(0, 60),
    description: `${cat.description} Explore curated utilities on toolkitpro.org.`.slice(0, 155),
    alternates: { canonical: `${SITE_URL}/categories/${params.slug}` },
    openGraph: {
      title: `${cat.label} | ${SITE_NAME}`,
      description: cat.description,
      url: `${SITE_URL}/categories/${params.slug}`,
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = categoryMap[params.slug as CategorySlug];
  if (!cat) notFound();
  const tools = getToolsByCategory(cat.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="text-xs text-slate-500">
        <Link href="/" className="hover:text-violet-700">
          Home
        </Link>{" "}
        / <span className="text-slate-800">{cat.label}</span>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">{cat.label}</h1>
      <p className="mt-2 max-w-2xl text-slate-600">{cat.description}</p>
      <p className="mt-2 text-sm text-slate-500">{tools.length} tools in this category.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
    </div>
  );
}
