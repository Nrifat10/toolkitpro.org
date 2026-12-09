import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ToolJsonLd } from "@/components/seo/JsonLd";
import { ToolActions } from "@/components/tools/ToolActions";
import { ToolImplView } from "@/components/tools/tool-registry";
import { ToolWorkspaceShell } from "@/components/tools/ToolWorkspaceShell";
import { ToolCard } from "@/components/ToolCard";
import { ToolFaqAccordion } from "@/components/tools/ToolFaqAccordion";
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

  const siblings = getToolsByCategory(tool.category).map((t) => ({
    slug: t.slug,
    name: t.name,
    icon: t.icon,
  }));

  const aboutHtml = buildAboutArticleHtml(tool);
  const trending = getTrendingTools(tool.slug, 6);

  return (
    <>
      <ToolJsonLd tool={tool} related={related} />

      <article>
        {/* Slim Breadcrumb + Quick Actions Bar (No bulky hero header!) */}
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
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

            <ToolActions slug={tool.slug} title={tool.name} />
          </div>

          {/* Crisp Centered iLovePDF-Style Tool Title */}
          <header className="mx-auto mt-4 max-w-2xl pb-4 text-center">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 sm:text-base">
              {tool.shortDescription}
            </p>
          </header>
        </div>

        {/* Immediate Full-Focus Interactive Workspace */}
        <ToolWorkspaceShell
          toolSlug={tool.slug}
          toolName={tool.name}
          category={cat}
          siblings={siblings}
        >
          <ToolImplView impl={tool.impl} />
        </ToolWorkspaceShell>

        {/* Clean Below-the-Fold Steps, Guide, FAQ & Related Tools */}
        <div className="border-t border-stone-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-2xl border border-stone-200/80 bg-stone-50/50 p-6">
                <h2 className="font-display text-lg font-bold text-stone-950">How to use {tool.name}</h2>
                <ol className="mt-4 space-y-2.5">
                  {tool.howToSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5322D]/10 font-mono text-[11px] font-bold text-[#E5322D]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="rounded-2xl border border-stone-200/80 bg-stone-50/50 p-6">
                <h2 className="font-display text-lg font-bold text-stone-950">Why use {SITE_NAME}</h2>
                <ul className="mt-4 space-y-2.5">
                  {[...tool.features.slice(0, 2), ...tool.benefits.slice(0, 2)].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="space-y-10 lg:col-span-8">
                <section aria-labelledby="guide-heading">
                  <span id="guide-heading" className="sr-only">
                    Guide for {tool.name}
                  </span>
                  <div
                    className="about-stack max-w-none [&_a]:break-words"
                    dangerouslySetInnerHTML={{ __html: aboutHtml }}
                  />
                </section>

                <section className="border-t border-stone-200/80 pt-8" aria-labelledby="faq-heading">
                  <h2 id="faq-heading" className="font-display text-xl font-bold tracking-tight text-stone-950">
                    Frequently asked questions
                  </h2>
                  <div className="mt-4">
                    <ToolFaqAccordion items={tool.faq} />
                  </div>
                </section>
              </div>

              <aside className="lg:col-span-4" aria-labelledby="popular-heading">
                <div className="sticky top-20 rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5">
                  <h2 id="popular-heading" className="font-display text-sm font-bold text-stone-950">
                    Popular tools
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {trending.map((t) => (
                      <li key={t.slug}>
                        <Link
                          href={`/tools/${t.slug}`}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-white px-3.5 py-2.5 text-sm font-medium text-stone-800 transition hover:border-stone-300 hover:text-[#E5322D]"
                        >
                          <span className="truncate">{t.name}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-[#E5322D]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/tools"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#E5322D] hover:underline"
                  >
                    Browse all {ALL_TOOLS.length} tools
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>
            </div>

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
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E5322D] hover:underline"
                  >
                    All {cat.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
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
