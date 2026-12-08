import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import { ToolIcon } from "@/components/ToolIcon";
import { CategoryJsonLd } from "@/components/seo/JsonLd";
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
  const count = getToolsByCategory(cat.slug).length;
  const title = `${cat.label} — ${count} Free Online Utilities`;
  const description = `${cat.description} Use ${count} free, private ${cat.label.toLowerCase()} directly in your browser on ${SITE_NAME}.`;
  return {
    title,
    description: description.slice(0, 158),
    alternates: { canonical: `${SITE_URL}/categories/${params.slug}` },
    openGraph: {
      title: `${cat.label} | ${SITE_NAME}`,
      description: cat.description,
      url: `${SITE_URL}/categories/${params.slug}`,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: `${cat.label} on ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cat.label} | ${SITE_NAME}`,
      description: cat.description,
      images: ["/opengraph-image.jpg"],
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = categoryMap[params.slug as CategorySlug];
  if (!cat) notFound();
  const tools = getToolsByCategory(cat.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <CategoryJsonLd category={cat} tools={tools} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-stone-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-stone-900">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/tools" className="hover:text-stone-900">
                All Tools
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-stone-900">{cat.label}</li>
          </ol>
        </nav>

        <header className="mt-6 flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:flex-row sm:items-start sm:justify-between sm:p-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border}`}
              >
                <ToolIcon name={cat.icon} className="h-5 w-5" />
              </span>
              <div>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-950 sm:text-3xl">
                  {cat.label}
                </h1>
                <p className="text-xs font-semibold text-stone-500">
                  {tools.length} browser-based utilities · No upload required
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              {cat.longDescription}
            </p>
          </div>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>

        <section className="mt-14 border-t border-stone-200 pt-10" aria-labelledby="other-hubs-heading">
          <h2 id="other-hubs-heading" className="font-display text-lg font-bold text-stone-950">
            Explore other categories
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-950"
              >
                <span className={`h-2 w-2 rounded-full ${c.accent.dot}`} />
                {c.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
