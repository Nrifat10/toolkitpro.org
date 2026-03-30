import type { CategorySlug } from "@/lib/categories";
import type { ToolBadge, ToolDef, ToolFAQ } from "@/lib/types";

function hashSlug(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return Math.abs(h);
}

const featurePool = (name: string, category: string) => [
  `${name} processes data client-side in your browser when possible, which helps keep sensitive drafts off third-party servers.`,
  `Optimized for ToolkitPro’s light interface: large tap targets, readable typography, and fast rerenders on phones and laptops.`,
  `Built for long-tail discovery: the workflow mirrors what users type into Google when they need a quick ${category} fix.`,
  `Works without accounts—open the page, run the tool, export or copy results, and move on.`,
  `Pairs well with adjacent ToolkitPro utilities so you can chain tasks (formatting, conversion, then download).`,
];

const howToPool = (name: string) => [
  `Open ${name} and confirm you’re on toolkitpro.org to avoid lookalike domains.`,
  `Paste, type, or upload the input your task requires. Most tools show live previews as you edit.`,
  `Adjust any optional settings (precision, encoding, template, or tax fields) to match your document.`,
  `Run the action—merge, convert, calculate, or generate—and verify the output preview.`,
  `Copy to clipboard, download your file, or print when available. Bookmark the page for repeat visits.`,
];

const benefitsPool = (name: string, category: string) => [
  `Save time versus installing niche desktop apps for one-off ${category} jobs.`,
  `Reduce friction for teammates who need an approachable interface without training.`,
  `Improve consistency in invoices, metadata, and conversions by using repeatable templates.`,
  `Stay mobile-ready: complete small tasks on your phone without sacrificing core options.`,
];

function makeFaq(name: string, category: string, keywords: string[]): ToolFAQ[] {
  const k = keywords[0] ?? `${name.toLowerCase()} online`;
  return [
    {
      q: `Is ${name} free on ToolkitPro?`,
      a: `Yes. ${name} is free to use on ToolkitPro.org. We monetize with respectful display ads so the core workflow stays accessible.`,
    },
    {
      q: `Do you store my files when I use ${name}?`,
      a: `ToolkitPro favors client-side processing for this ${category} tool whenever browsers can handle it safely. Always review on-screen notices for your specific workflow.`,
    },
    {
      q: `How is this different from other ${category} tool sites?`,
      a: `ToolkitPro focuses on predictable layouts, fast loading, and tight internal linking so you can find related utilities like ${k} alternatives without dead ends.`,
    },
    {
      q: `Can I use ${name} on mobile?`,
      a: `The interface is responsive and touch-friendly. Complex uploads still work best on modern mobile browsers with available memory.`,
    },
    {
      q: `What should I do if an export looks off?`,
      a: `Double-check source formatting, embedded fonts, and tax settings. Try a smaller sample file, then scale up once the preview matches expectations.`,
    },
  ];
}

export interface RawTool {
  slug: string;
  name: string;
  category: CategorySlug;
  shortDescription: string;
  keywords: string[];
  impl: string;
  relatedSlugs: string[];
  popular?: boolean;
  addedAt?: string;
  /** Optional; if omitted, derived: popular → HOT, else addedAt → NEW */
  badge?: ToolBadge;
  /** optional overrides */
  features?: string[];
  howToSteps?: string[];
  benefits?: string[];
  longTailPhrases?: string[];
  /** Specific icon name from lucide-react */
  icon?: string;
}

export function finalizeTool(r: RawTool): ToolDef {
  const h = hashSlug(r.slug);
  const catLabel = r.category;
  const fp = featurePool(r.name, catLabel);
  const features = r.features ?? [fp[h % fp.length], fp[(h + 1) % fp.length], fp[(h + 2) % fp.length]];
  const how = howToPool(r.name);
  const howToSteps =
    r.howToSteps ??
    [how[h % how.length], how[(h + 1) % how.length], how[(h + 2) % how.length], how[(h + 3) % how.length], how[(h + 4) % how.length]];
  const bp = benefitsPool(r.name, catLabel);
  const benefits = r.benefits ?? [bp[h % bp.length], bp[(h + 1) % bp.length], bp[(h + 2) % bp.length]];
  const longTailPhrases =
    r.longTailPhrases ??
    [
      `free ${r.name.toLowerCase()} no signup`,
      `${r.keywords[0] ?? r.slug.replace(/-/g, " ")} for small business`,
      `fast ${r.name.toLowerCase()} in browser`,
      `${catLabel} toolkit for marketers and developers`,
      `alternative to desktop apps for ${r.name.toLowerCase()}`,
    ];
  const badge: ToolBadge | undefined =
    r.badge ?? (r.popular ? "HOT" : r.addedAt ? "NEW" : undefined);
  return {
    slug: r.slug,
    name: r.name,
    category: r.category,
    shortDescription: r.shortDescription,
    keywords: r.keywords,
    longTailPhrases,
    features,
    howToSteps,
    benefits,
    faq: makeFaq(r.name, catLabel, r.keywords),
    relatedSlugs: r.relatedSlugs,
    popular: r.popular,
    addedAt: r.addedAt,
    badge,
    impl: r.impl,
    icon: r.icon,
  };
}