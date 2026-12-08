import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ToolJsonLd } from "@/components/seo/JsonLd";
import { ToolActions } from "@/components/tools/ToolActions";
import { ToolImplView } from "@/components/tools/tool-registry";
import { ToolWorkspaceShell } from "@/components/tools/ToolWorkspaceShell";
import { ToolCard } from "@/components/ToolCard";
import { ToolFaqAccordion } from "@/components/tools/ToolFaqAccordion";
import { ToolIcon } from "@/components/ToolIcon";
import { ALL_TOOLS, getToolBySlug, getToolsByCategory, getTrendingTools } from "@/data/tools";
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

  const categoryTools = getToolsByCategory(tool.category);
  const siblings = [
    { slug: tool.slug, name: tool.name, icon: tool.icon },
    ...categoryTools
      .filter((t) => t.slug !== tool.slug)
      .slice(0, 7)
      .map((t) => ({ slug: t.slug, name: t.name, icon: t.icon })),
  ];

  const aboutHtml = buildAboutArticleHtml(tool);
  const trending = getTrendingTools(tool.slug, 6);

  return (
    <>
      <ToolJsonLd tool={tool} related={related} />

      <article>
        {/* Crisp Studio Header Band */}
        <div className="border-b border-stone-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7">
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

            <header className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3.5">
                <div
                  className={`mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border} shadow-subtle`}
                >
                  <ToolIcon name={tool.icon} className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-950 sm:text-3xl">
                      {tool.name}
                    </h1>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${cat.accent.bg} ${cat.accent.text} ${cat.accent.border}`}
                    >
                      {cat.label}
                    </Link>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm text-stone-600 sm:text-[15px]">
                    {tool.shortDescription}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <ToolActions slug={tool.slug} title={tool.name} />
              </div>
            </header>
          </div>
        </div>

        {/* Interactive Studio Stage + Desktop Sidebar */}
        <ToolWorkspaceShell
          toolSlug={tool.slug}
          toolName={tool.name}
          category={cat}
          howToSteps={tool.howToSteps}
          siblings={siblings}
        >
          <ToolImplView impl={tool.impl} />
        </ToolWorkspaceShell>

        {/* Below-the-Fold Documentation & Related Workflows */}
        <div className="border-t border-stone-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Main Guide Column */}
              <div className="space-y-10 lg:col-span-8">
                {/* Key Highlights */}
                <section aria-labelledby="benefits-heading">
                  <h2 id="benefits-heading" className="font-display text-xl font-bold tracking-tight text-stone-950">
                    Key capabilities
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[...tool.features.slice(0, 2), ...tool.benefits.slice(0, 2)].map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-stone-200/80 bg-stone-50/60 p-4 text-sm leading-relaxed text-stone-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Practical Guide */}
                <section className="border-t border-stone-200/80 pt-8" aria-labelledby="guide-heading">
                  <span id="guide-heading" className="sr-only">
                    Guide for {tool.name}
                  </span>
                  <div
                    className="about-stack max-w-none [&_a]:break-words"
                    dangerouslySetInnerHTML={{ __html: aboutHtml }}
                  />
                </section>

                {/* FAQ */}
                <section className="border-t border-stone-200/80 pt-8" aria-labelledby="faq-heading">
                  <h2 id="faq-heading" className="font-display text-xl font-bold tracking-tight text-stone-950">
                    Frequently asked questions
                  </h2>
                  <div className="mt-4">
                    <ToolFaqAccordion items={tool.faq} />
                  </div>
                </section>
              </div>

              {/* Popular Tools Rail */}
              <aside className="lg:col-span-4" aria-labelledby="popular-heading">
                <div className="sticky top-24 rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5">
                  <h2 id="popular-heading" className="font-display text-sm font-bold text-stone-950">
                    Popular on {SITE_NAME}
                  </h2>
                  <p className="mt-1 text-xs text-stone-500">
                    Jump into another fast browser tool.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {trending.map((t) => (
                      <li key={t.slug}>
                        <Link
                          href={`/tools/${t.slug}`}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-white px-3.5 py-2.5 text-sm font-medium text-stone-800 shadow-subtle transition hover:border-stone-300 hover:text-blue-700"
                        >
                          <span className="truncate">{t.name}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-blue-700" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/tools"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                  >
                    Browse all {ALL_TOOLS.length} tools
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>
            </div>

            {/* Related Tools Full Width */}
            {related.length > 0 ? (
              <section className="mt-12 border-t border-stone-200/80 pt-10" aria-labelledby="related-heading">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 id="related-heading" className="font-display text-xl font-bold tracking-tight text-stone-950">
                      Related tools
                    </h2>
                    <p className="mt-1 text-sm text-stone-600">
                      Continue your workflow with adjacent {cat.label.toLowerCase()}.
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
          </div>
        </div>
      </article>
    </>
  );
}
