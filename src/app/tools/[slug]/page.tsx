import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ToolJsonLd } from "@/components/seo/JsonLd";
import { ToolActions } from "@/components/tools/ToolActions";
import { ToolImplView } from "@/components/tools/tool-registry";
import { ToolCard } from "@/components/ToolCard";
import { ToolFaqAccordion } from "@/components/tools/ToolFaqAccordion";
import { ToolIcon } from "@/components/ToolIcon";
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
  const related = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter(Boolean) as NonNullable<ReturnType<typeof getToolBySlug>>[];
  const aboutHtml = buildAboutArticleHtml(tool);
  const trending = getTrendingTools(tool.slug, 6);

  return (
    <>
      <ToolJsonLd tool={tool} related={related} />
      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-stone-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-stone-900">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/categories/${tool.category}`} className="hover:text-stone-900">
                {cat.label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-stone-900">{tool.name}</li>
          </ol>
        </nav>

        {/* Compact, Focused Tool Header */}
        <header className="mt-5 flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div
              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border}`}
            >
              <ToolIcon name={tool.icon} className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-950 sm:text-3xl">
                {tool.name}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-stone-600 sm:text-base">
                {tool.shortDescription}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <ToolActions slug={tool.slug} title={tool.name} />
          </div>
        </header>

        {/* Interactive Tool Workspace (Immediately Above the Fold) */}
        <section aria-label={`${tool.name} workspace`} className="pb-12">
          <ToolImplView impl={tool.impl} />
        </section>

        {/* How to Use + Key Highlights (Clean 2-column grid) */}
        <section className="grid gap-6 border-t border-stone-200/80 py-10 md:grid-cols-2">
          <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-subtle">
            <h2 className="font-display text-lg font-bold text-stone-950">How to use {tool.name}</h2>
            <ol className="mt-4 space-y-3">
              {tool.howToSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-stone-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-100 text-[11px] font-bold text-stone-700 tabular-nums">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-subtle">
            <h2 className="font-display text-lg font-bold text-stone-950">Why use this tool</h2>
            <ul className="mt-4 space-y-3">
              {[...tool.features.slice(0, 2), ...tool.benefits.slice(0, 2)].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Practical Guide */}
        <section className="border-t border-stone-200/80 py-10" aria-labelledby="guide-heading">
          <span id="guide-heading" className="sr-only">
            Guide for {tool.name}
          </span>
          <div
            className="about-stack max-w-none [&_a]:break-words"
            dangerouslySetInnerHTML={{ __html: aboutHtml }}
          />
        </section>

        {/* FAQ */}
        <section className="border-t border-stone-200/80 py-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-xl font-bold tracking-tight text-stone-950 sm:text-2xl">
            Frequently asked questions
          </h2>
          <div className="mt-5">
            <ToolFaqAccordion items={tool.faq} />
          </div>
        </section>

        {/* Related Tools */}
        {related.length > 0 ? (
          <section className="border-t border-stone-200/80 py-10" aria-labelledby="related-heading">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="related-heading" className="font-display text-xl font-bold tracking-tight text-stone-950">
                  Related tools
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  Frequently paired with {tool.name}.
                </p>
              </div>
              <Link
                href={`/categories/${cat.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                All {cat.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        ) : null}

        {/* More Popular Tools */}
        <aside className="border-t border-stone-200/80 py-10" aria-labelledby="popular-heading">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 id="popular-heading" className="font-display text-base font-bold text-stone-950">
                  More popular tools on {SITE_NAME}
                </h2>
                <p className="mt-0.5 text-xs text-stone-500">
                  Jump directly into another browser utility.
                </p>
              </div>
              <Link href="/tools" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline">
                View all {ALL_TOOLS.length} tools
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {trending.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-stone-50/70 px-3.5 py-2.5 text-sm font-medium text-stone-800 transition hover:border-stone-300 hover:bg-white hover:text-blue-700"
                  >
                    <span className="truncate">{t.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-blue-700" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </article>
    </>
  );
}
