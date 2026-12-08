import type { ToolDef } from "./types";
import { categoryMap, type CategorySlug } from "./categories";
import { SITE_NAME } from "./site";
import { getToolBySlug } from "@/data/tools";
import { linkToolNamesInHtml } from "./internal-linkify";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const CATEGORY_PRACTICAL_GUIDANCE: Record<CategorySlug, { heading: string; bullets: string[]; techNote: string }> = {
  pdf: {
    heading: "Practical tips for working with PDFs",
    bullets: [
      "Verify the page count and orientation immediately after processing, especially when combining files created by different apps.",
      "Keep an unmodified copy of signed or archived source PDFs before compressing or converting to grayscale.",
      "For scanned documents with large photos, compress or downsample images before emailing to stay under common 10–25 MB attachment limits.",
    ],
    techNote:
      "All PDF manipulation runs locally inside your browser using modern client-side PDF rendering and assembly engines—no server upload queue and no file retention.",
  },
  image: {
    heading: "Choosing the right image format and settings",
    bullets: [
      "Use WebP or compressed JPG for photographs and hero banners to keep website load times fast.",
      "Choose PNG when you need lossless sharp edges, UI screenshots, logos, or transparent backgrounds.",
      "Resize images close to their final display dimensions before compressing—halving dimensions reduces total pixels by 75%.",
    ],
    techNote:
      "Image decoding, resizing, and re-encoding happen locally via your browser's HTML5 Canvas API, keeping private screenshots and brand assets strictly on your device.",
  },
  seo: {
    heading: "On-page SEO best practices to keep in mind",
    bullets: [
      "Aim for descriptive, natural titles around 50–60 characters (~580px) so key terms aren't clipped in search results.",
      "Write meta descriptions around 140–158 characters that clearly summarize what the reader gets rather than repeating keywords.",
      "Keep URLs lowercase, concise, and hyphen-separated, and validate structured data whenever you update page templates.",
    ],
    techNote:
      "Every SEO check and markup generator runs locally in real time so you can iterate on drafts privately before publishing to production.",
  },
  developer: {
    heading: "Tips for cleaner debugging and data formatting",
    bullets: [
      "Validate JSON, YAML, or XML syntax locally before committing configuration changes or testing webhook payloads.",
      "Remember that Base64 and URL encoding are data-transport encodings—not encryption—and JWT payloads are readable without a secret key.",
      "Use consistent UTF-8 inputs and double-check whitespace or line endings when comparing diffs across operating systems.",
    ],
    techNote:
      "Processing executes entirely in client-side JavaScript and the Web Crypto API, making it safe to inspect configuration snippets and test strings without third-party logging.",
  },
  text: {
    heading: "Getting clean copy faster",
    bullets: [
      "Normalize extra spaces and line breaks first when cleaning text copied from PDFs or emails, then run sorting or deduplication.",
      "Check both character count with spaces and without spaces when preparing ad copy, social posts, or form-limited fields.",
      "Use regular-expression mode carefully in batch find-and-replace—test your pattern on a short sample before running it on a full draft.",
    ],
    techNote:
      "Text transformations execute instantaneously in browser memory with zero network latency, even on long articles and multi-thousand-line lists.",
  },
  calculators: {
    heading: "How to get accurate estimates",
    bullets: [
      "Double-check whether percentages (such as annual interest, tax rate, or discount) apply monthly, annually, or per item.",
      "Run a baseline scenario and a conservative scenario side by side to see how small rate or term changes affect your total.",
      "Treat financial, tax, and health outputs as planning estimates and confirm official figures with a licensed specialist when needed.",
    ],
    techNote:
      "All calculations run deterministically in your browser with immediate updates as you type—nothing you enter is stored or shared.",
  },
  converters: {
    heading: "Avoiding common conversion pitfalls",
    bullets: [
      "Check binary (KiB/MiB, base 1024) vs. decimal (KB/MB, base 1000) conventions when comparing storage specs and operating system reports.",
      "Verify whether timestamps are in Unix seconds (10 digits) or milliseconds (13 digits) before converting logs or API responses.",
      "When converting between CSV and JSON, confirm header names are unique and quoted commas are preserved.",
    ],
    techNote:
      "Conversions run directly in your browser without round-trip requests, giving you instant bi-directional results offline or on mobile.",
  },
  business: {
    heading: "Tips for client-ready business documents",
    bullets: [
      "Include an invoice or reference number, clear due date (such as Net 15 or Net 30), and itemized line descriptions to prevent payment delays.",
      "Double-check subtotal, discount, and tax calculations before exporting or printing the PDF for your client.",
      "Save a local PDF archive of every issued invoice, quote, credit note, or purchase order for bookkeeping.",
    ],
    techNote:
      "Document previews and PDF exports are generated right in your browser, so client names, pricing, and billing details stay completely confidential.",
  },
};

/**
 * Generates genuinely helpful, tool- and category-specific editorial guide HTML.
 */
export function buildAboutArticleHtml(tool: ToolDef): string {
  const cat = categoryMap[tool.category];
  const guide = CATEGORY_PRACTICAL_GUIDANCE[tool.category];

  const relatedLinks = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter(Boolean)
    .slice(0, 4) as ToolDef[];

  const tipItems = guide.bullets.map((b) => `<li>${esc(b)}</li>`).join("\n");

  const pairingBlock =
    relatedLinks.length > 0
      ? `<h2 class="about-h2">Common next steps</h2>
<p class="about-p">After using ${esc(tool.name)}, users often continue their workflow with ${relatedLinks
          .map(
            (rt) =>
              `<a href="/tools/${rt.slug}" class="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900">${esc(rt.name)}</a>`,
          )
          .join(", ")}. You can also browse the full <a href="/categories/${cat.slug}" class="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900">${esc(cat.label)}</a> collection.</p>`
      : "";

  const raw = `
<h2 class="about-h2">What ${esc(tool.name)} helps you do</h2>
<p class="about-p">${esc(tool.shortDescription)} Part of the ${esc(cat.label)} suite on ${SITE_NAME}, ${esc(tool.name)} is designed to take you from raw input to a ready-to-use result in a few clicks—without installing desktop apps or creating an account.</p>

<h2 class="about-h2">${esc(guide.heading)}</h2>
<ul class="about-ul">
${tipItems}
</ul>

<h2 class="about-h2">Local browser privacy</h2>
<p class="about-p">${esc(guide.techNote)}</p>

${pairingBlock}
`.trim();

  return linkToolNamesInHtml(raw, tool.slug);
}
