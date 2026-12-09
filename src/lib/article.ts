import type { ToolDef } from "./types";
import { categoryMap } from "./categories";
import { SITE_NAME } from "./site";
import { getToolBySlug } from "@/data/tools";
import { linkToolNamesInHtml } from "./internal-linkify";
import { getToolSpecs } from "./tool-specs";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Generates tool-specific, AdSense-safe, genuinely helpful editorial documentation.
 */
export function buildAboutArticleHtml(tool: ToolDef): string {
  const cat = categoryMap[tool.category];
  const spec = getToolSpecs(tool);

  const relatedLinks = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter(Boolean)
    .slice(0, 4) as ToolDef[];

  const pairingBlock =
    relatedLinks.length > 0
      ? `<h2 class="about-h2">Recommended next steps</h2>
<p class="about-p">Need to keep going after using ${esc(tool.name)}? Many people pair it with ${relatedLinks
          .map(
            (rt) =>
              `<a href="/tools/${rt.slug}" class="font-medium text-[#E5322D] underline decoration-red-200 underline-offset-2 hover:text-red-800">${esc(rt.name)}</a>`,
          )
          .join(", ")}. You can also browse every utility inside our <a href="/categories/${cat.slug}" class="font-medium text-[#E5322D] underline decoration-red-200 underline-offset-2 hover:text-red-800">${esc(cat.label)}</a> hub.</p>`
      : "";

  const raw = `
<h2 class="about-h2">About ${esc(tool.name)}</h2>
<p class="about-p">${esc(tool.shortDescription)} Built inside the ${esc(cat.label)} suite on ${SITE_NAME}, ${esc(tool.name)} runs directly in your browser using ${esc(spec.engine)}—giving you immediate output without installing desktop software, creating an account, or waiting on remote upload queues.</p>

<h2 class="about-h2">Common use cases</h2>
<p class="about-p">${esc(spec.useCase)}</p>

<h2 class="about-h2">Technical overview</h2>
<ul class="about-ul">
  <li><strong>Accepted input:</strong> ${esc(spec.input)}</li>
  <li><strong>Generated output:</strong> ${esc(spec.output)}</li>
  <li><strong>Processing engine:</strong> ${esc(spec.engine)} (local browser execution)</li>
  <li><strong>Privacy guarantee:</strong> Files and inputs stay on your device and are never uploaded to external storage.</li>
</ul>

<h2 class="about-h2">Best practice tip</h2>
<p class="about-p">${esc(spec.bestPractice)}</p>

${pairingBlock}
`.trim();

  return linkToolNamesInHtml(raw, tool.slug);
}
