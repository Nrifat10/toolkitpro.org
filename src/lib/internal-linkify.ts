import { ALL_TOOLS } from "@/data/tools";

/**
 * Wraps recognized tool names in anchors. Skips current page slug.
 * Does not wrap text inside existing &lt;a&gt;...&lt;/a&gt; blocks (avoids nested links).
 */
export function linkToolNamesInHtml(html: string, excludeSlug?: string): string {
  const tools = [...ALL_TOOLS].filter((t) => t.slug !== excludeSlug).sort((a, b) => b.name.length - a.name.length);

  function linkifyPlainSegment(text: string): string {
    if (!tools.length || !text) return text;
    let i = 0;
    let out = "";
    while (i < text.length) {
      let best: { slug: string; raw: string } | null = null;
      for (const t of tools) {
        const n = t.name.length;
        if (i + n > text.length) continue;
        const raw = text.slice(i, i + n);
        if (raw.toLowerCase() !== t.name.toLowerCase()) continue;
        const before = i > 0 ? text[i - 1] : " ";
        const after = i + n < text.length ? text[i + n] : " ";
        if (/[A-Za-z0-9]/.test(before) || /[A-Za-z0-9]/.test(after)) continue;
        if (!best || n > best.raw.length) best = { slug: t.slug, raw };
      }
      if (best) {
        out += `<a href="/tools/${best.slug}" class="font-medium text-violet-700 underline decoration-violet-300 underline-offset-2 transition hover:text-violet-900">${best.raw}</a>`;
        i += best.raw.length;
      } else {
        out += text[i];
        i++;
      }
    }
    return out;
  }

  const parts = html.split(/(<[^>]+>)/);
  let anchorDepth = 0;
  return parts
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<a\b/i.test(part)) anchorDepth += 1;
        else if (/^<\/a>/i.test(part)) anchorDepth = Math.max(0, anchorDepth - 1);
        return part;
      }
      if (anchorDepth > 0) return part;
      return linkifyPlainSegment(part);
    })
    .join("");
}
