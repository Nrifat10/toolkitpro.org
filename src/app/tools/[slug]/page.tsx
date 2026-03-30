import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolJsonLd } from "@/components/seo/JsonLd";
import { ToolActions } from "@/components/tools/ToolActions";
import { ToolImplView } from "@/components/tools/tool-registry";
import { ToolCard } from "@/components/ToolCard";
import { ToolFaqAccordion } from "@/components/tools/ToolFaqAccordion";
import { ALL_TOOLS, getToolBySlug, getTrendingTools } from "@/data/tools";
import { buildAboutArticleHtml } from "@/lib/article";
import { categoryMap } from "@/lib/categories";
import { toolMetadata } from "@/lib/metadata-utils";
import { SITE_NAME } from "@/lib/site";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return ALL_TOOLS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: Props) {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};
  return toolMetadata(tool);
}

export default function ToolPage({ params }: Props) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const cat = categoryMap[tool.category];
  const related = tool.relatedSlugs.map((s) => getToolBySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof getToolBySlug>>[];
  const aboutHtml = buildAboutArticleHtml(tool);
  const trending = getTrendingTools(tool.slug, 8);

  return (
    <>
      <ToolJsonLd tool={tool} related={related} />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex flex-wrap gap-1">
            <li>
              <Link href="/" className="hover:text-violet-700">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href={`/categories/${tool.category}`} className="hover:text-violet-700">
                {cat.label}
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-800">{tool.name}</li>
          </ol>
        </nav>

        <header className="mt-6 border-b border-slate-200 pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{tool.name}</h1>
          <p className="mt-3 text-lg text-slate-600">{tool.shortDescription}</p>
          <div className="mt-6">
            <ToolActions slug={tool.slug} title={tool.name} />
          </div>
        </header>

        <div className="py-8">
          <ToolImplView impl={tool.impl} />
        </div>

        <section className="border-t border-slate-200 py-10">
          <h2 className="text-xl font-semibold text-slate-900">How to use</h2>
          <ol className="mt-4 list-inside list-decimal space-y-2 text-slate-700">
            {tool.howToSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="border-t border-slate-200 py-10" aria-labelledby="about-heading">
          <h2 id="about-heading" className="text-xl font-semibold text-slate-900 md:text-2xl">
            About this tool
          </h2>
        
          <div
            className="about-stack mt-6 max-w-none text-slate-700 [&_a]:break-words"
            dangerouslySetInnerHTML={{ __html: aboutHtml }}
          />
        </section>

        <section className="border-t border-slate-200 py-10">
          <h2 className="text-xl font-semibold text-slate-900">Benefits</h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            {tool.benefits.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-violet-600">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-slate-200 py-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl font-semibold text-slate-900 md:text-2xl">
            FAQ
          </h2>
          <div className="mt-6">
            <ToolFaqAccordion items={tool.faq} />
          </div>
        </section>

        <section className="border-t border-slate-200 py-10">
          <h2 className="text-xl font-semibold text-slate-900">Related tools</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>

        <aside className="border-t border-slate-200 py-10" aria-labelledby="trending-heading">
          <div className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-sky-50/80 via-white to-violet-50/60 p-6 shadow-sm">
            <h2 id="trending-heading" className="text-lg font-semibold text-slate-900">
              Trending tools
            </h2>
            <p className="mt-1 text-sm text-slate-600">Popular picks other readers open next—keep exploring {SITE_NAME}.</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {trending.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3 text-sm font-medium text-slate-800 shadow-sm transition hover:border-violet-300 hover:shadow-md"
                  >
                    <span className="group-hover:text-violet-800">{t.name}</span>
                    <span className="text-violet-600 opacity-0 transition group-hover:opacity-100" aria-hidden>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center">
              <Link href="/tools" className="text-sm font-semibold text-violet-700 underline underline-offset-2 hover:text-violet-900">
                View all tools
              </Link>
            </div>
          </div>
        </aside>
      </article>
    </>
  );
}
