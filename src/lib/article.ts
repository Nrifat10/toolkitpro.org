import type { ToolDef } from "./types";
import { categoryMap } from "./categories";
import { SITE_NAME } from "./site";
import { getToolBySlug } from "@/data/tools";
import { linkToolNamesInHtml } from "./internal-linkify";

/**
 * Long-form “About this tool” HTML for tool pages.
 *
 * Per-tool FAQ copy lives on `ToolDef.faq` in `src/data/tools.ts`. The FAQ **UI** is the
 * `ToolFaqAccordion` client component (`src/components/tools/ToolFaqAccordion.tsx`), rendered
 * from `app/tools/[slug]/page.tsx`—not embedded in the HTML returned here.
 */

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Structured SEO article: short paragraphs, H3 sections, feature bullets, then auto internal links.
 */
export function buildAboutArticleHtml(tool: ToolDef): string {
  const cat = categoryMap[tool.category];
  const k1 = tool.keywords[0] ?? tool.slug.replace(/-/g, " ");
  const k2 = tool.keywords[1] ?? `free ${tool.name.toLowerCase()}`;
  const k3 = tool.longTailPhrases[0] ?? `${tool.name} tutorial`;

  const relatedLinks = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter(Boolean)
    .slice(0, 5) as ToolDef[];

  const featureItems = tool.features.map((f) => `<li>${esc(f)}</li>`).join("\n");

  const internalNav =
    relatedLinks.length > 0
      ? `<p class="mt-4 text-sm leading-relaxed text-slate-700">Many visitors pair this page with ${relatedLinks
          .map((rt) => `<a href="/tools/${rt.slug}" class="font-medium text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900">${esc(rt.name)}</a>`)
          .join(", ")}—each tool stays interlinked so you can finish workflows without dead ends.</p>`
      : "";

  const raw = `
<h2 class="about-h2">Why people search for this</h2>
<p class="about-p">When professionals look for <strong>${esc(k1)}</strong> or <strong>${esc(k2)}</strong>, they want speed, clarity, and output they can trust.</p>
<p class="about-p">${SITE_NAME} designed ${esc(tool.name)} for that intent: a light interface, readable type, and actions that feel like modern web apps—without mystery installs.</p>

<h2 class="about-h2">Where it fits in ${esc(cat.label)}</h2>
<p class="about-p">${esc(tool.name)} is part of our <strong>${esc(cat.label)}</strong> hub on toolkitpro.org.</p>
<p class="about-p">Use it when you are polishing deliverables, prepping assets, or handling ${esc(k3)}—then move on to deeper work.</p>

<h2 class="about-h2">What you get</h2>
<h3 class="about-h3">Feature highlights</h3>
<ul class="about-ul">
${featureItems}
</ul>

<h2 class="about-h2">Browser-first workflows</h2>
<p class="about-p">Desktop suites are powerful but slow for one-off tasks. Utilities like ${esc(tool.name)} skip installers and work across laptops, Chromebooks, and phones.</p>
<p class="about-p">That matters for consultants, teachers, ecommerce teams, and marketers who switch devices all day.</p>

<h2 class="about-h2">SEO and helpful content</h2>
<p class="about-p">This page answers real questions: Is it free? Is it private? Can I use it on mobile? Can I export or share results?</p>
<p class="about-p">We avoid thin “doorway” copy and instead connect you to adjacent utilities like Image Compressor, Invoice Generator, or JSON Formatter when those names appear naturally in the prose.</p>

<h2 class="about-h2">Performance and ads</h2>
<p class="about-p">We bias toward client-side work when browsers can handle it. That supports fast loads and clearer privacy boundaries.</p>
<p class="about-p">${SITE_NAME} layouts leave predictable space if you monetize with Google AdSense or similar—editorial blocks stay distinct from ad regions.</p>

${internalNav}

<h2 class="about-h2">Choosing a tools site</h2>
<p class="about-p">Compare responsiveness, defaults, and whether related links actually resolve. Broken navigation hurts users and crawl paths alike.</p>
<p class="about-p">Bookmark ${esc(tool.name)} when ${esc(cat.label.toLowerCase())} tasks stack up—we keep category hubs and breadcrumbs consistent.</p>

<h2 class="about-h2">Professional disclaimer</h2>
<p class="about-p">${esc(tool.name)} assists productivity—it does not replace licensed advice for tax, legal, medical, or regulated topics.</p>
<p class="about-p">${SITE_NAME} focuses on faithful encodes, clean PDF handling, credible SEO snippets, and printable business documents you can review with your team.</p>

<h2 class="about-h2">Editorial standards and accessibility</h2>
<h3 class="about-h3">How we write and build pages</h3>
<p class="about-p">Articles and in-page guidance aim to answer real questions in plain language—no filler, and no awkward strings of URLs in the copy.</p>
<p class="about-p">Interactive controls use visible labels, sufficient contrast on our light theme, and patterns that work with keyboard navigation and common assistive technologies.</p>
`.trim();

  return linkToolNamesInHtml(raw, tool.slug);
}
