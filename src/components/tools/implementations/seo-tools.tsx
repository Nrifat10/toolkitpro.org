"use client";

import { useMemo, useState } from "react";
import { CopyButton, Field, ToolSurface } from "../ui-shell";

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

export function MetaTagGenerator() {
  const [title, setTitle] = useState("ToolkitPro — Free Online Tools");
  const [desc, setDesc] = useState("Merge PDFs, compress images, preview SERP snippets, format JSON, and build invoices right in your browser.");
  const [robots, setRobots] = useState("index,follow");

  const out = useMemo(
    () =>
      `<title>${escapeHtml(title)}</title>\n<meta name="description" content="${escapeHtml(desc)}" />\n<meta name="robots" content="${robots}" />`,
    [title, desc, robots],
  );

  return (
    <ToolSurface title="HTML Meta Tag Generator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={`Title (${title.length}/60 chars)`}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full" />
        </Field>
        <Field label="Robots Directive">
          <select value={robots} onChange={(e) => setRobots(e.target.value)} className="w-full">
            <option value="index,follow">index, follow (Default)</option>
            <option value="noindex,follow">noindex, follow</option>
            <option value="index,nofollow">index, nofollow</option>
            <option value="noindex,nofollow">noindex, nofollow</option>
          </select>
        </Field>
      </div>
      <Field label={`Meta Description (${desc.length}/160 chars)`}>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} className="w-full" />
      </Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">Generated HTML</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={4} className="w-full font-mono text-xs" aria-label="Generated meta tags" />
      </div>
    </ToolSurface>
  );
}

export function OpenGraphGenerator() {
  const [t, setT] = useState("ToolkitPro — 126+ Free Browser Tools");
  const [d, setD] = useState("Fast, private PDF, image, SEO, and developer utilities directly in your browser.");
  const [u, setU] = useState("https://toolkitpro.org");
  const [img, setImg] = useState("https://toolkitpro.org/opengraph-image.jpg");

  const out = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtml(t)}" />`,
    `<meta property="og:description" content="${escapeHtml(d)}" />`,
    `<meta property="og:url" content="${escapeHtml(u)}" />`,
    `<meta property="og:image" content="${escapeHtml(img)}" />`,
  ].join("\n");

  return (
    <ToolSurface title="Open Graph Tag Generator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="og:title"><input value={t} onChange={(e) => setT(e.target.value)} className="w-full" /></Field>
        <Field label="og:url"><input value={u} onChange={(e) => setU(e.target.value)} className="w-full" /></Field>
      </div>
      <Field label="og:description"><textarea value={d} onChange={(e) => setD(e.target.value)} rows={2} className="w-full" /></Field>
      <Field label="og:image"><input value={img} onChange={(e) => setImg(e.target.value)} className="w-full" /></Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">Open Graph HTML</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={6} className="w-full font-mono text-xs" aria-label="Open Graph tags" />
      </div>
    </ToolSurface>
  );
}

export function SlugGenerator() {
  const [t, setT] = useState("How to Optimize PDFs & Images for Faster Web Pages!");
  const slug = t
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return (
    <ToolSurface title="SEO URL Slug Generator">
      <Field label="Page Title or Headline">
        <textarea value={t} onChange={(e) => setT(e.target.value)} rows={2} className="w-full" />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
        <code className="break-all font-mono text-sm font-semibold text-blue-900">/{slug}</code>
        <CopyButton text={slug} label="Copy slug" />
      </div>
    </ToolSurface>
  );
}

export function KeywordDensityChecker() {
  const [kw, setKw] = useState("browser");
  const [body, setBody] = useState(
    "ToolkitPro runs every utility directly in your browser. Local browser processing keeps private files safe and fast.",
  );
  const stat = useMemo(() => {
    const words = body.toLowerCase().match(/\b[a-z0-9']+\b/g) ?? [];
    const target = kw.trim().toLowerCase();
    const count = target ? words.filter((w) => w === target).length : 0;
    const dens = words.length ? ((count / words.length) * 100).toFixed(2) : "0.00";
    return { count, words: words.length, dens };
  }, [kw, body]);

  return (
    <ToolSurface title="Keyword Density Checker">
      <Field label="Target Keyword">
        <input value={kw} onChange={(e) => setKw(e.target.value)} className="w-full" />
      </Field>
      <Field label="Article or Page Copy">
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={6} className="w-full" />
      </Field>
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-center">
          <p className="text-[11px] font-semibold uppercase text-stone-500">Matches</p>
          <p className="mt-1 font-display text-2xl font-bold text-stone-950 tabular-nums">{stat.count}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-center">
          <p className="text-[11px] font-semibold uppercase text-stone-500">Total Words</p>
          <p className="mt-1 font-display text-2xl font-bold text-stone-950 tabular-nums">{stat.words}</p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 text-center">
          <p className="text-[11px] font-semibold uppercase text-blue-700">Density</p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-900 tabular-nums">{stat.dens}%</p>
        </div>
      </div>
    </ToolSurface>
  );
}

export function TitleLengthChecker() {
  const [t, setT] = useState("Free PDF Merger Online — Fast & Private | ToolkitPro");
  const len = [...t].length;
  const pct = Math.min(100, Math.round((len / 60) * 100));
  const status = len === 0 ? "empty" : len <= 60 ? "good" : "long";

  return (
    <ToolSurface title="Title Tag Length Checker">
      <Field label="Page Title">
        <input value={t} onChange={(e) => setT(e.target.value)} className="w-full" />
      </Field>
      <div className="space-y-2">
        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
          <div
            className={`h-full rounded-full transition-all ${
              status === "good" ? "bg-emerald-500" : status === "long" ? "bg-amber-500" : "bg-stone-300"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className={`text-sm font-medium ${status === "good" ? "text-emerald-700" : "text-amber-700"}`}>
          {len} / 60 characters —{" "}
          {status === "good" ? "Optimal length for Google desktop results" : "May truncate on desktop search results"}
        </p>
      </div>
    </ToolSurface>
  );
}

export function MetaDescriptionOptimizer() {
  const [d, setD] = useState(
    "Merge PDF files free in your browser with ToolkitPro — fast, private tools for PDFs, images, SEO, code, and business docs.",
  );
  const len = [...d].length;
  const ok = len >= 120 && len <= 160;

  return (
    <ToolSurface title="Meta Description Optimizer">
      <Field label="Meta Description">
        <textarea value={d} onChange={(e) => setD(e.target.value)} rows={4} className="w-full" />
      </Field>
      <div className="flex items-center justify-between gap-2">
        <p className={`text-sm font-medium ${ok ? "text-emerald-700" : "text-amber-700"}`}>
          {len} characters — {ok ? "Ideal SERP length (120–160 chars)" : len < 120 ? "Could be slightly more descriptive (aim 120–160)" : "Consider trimming under 160 characters"}
        </p>
        <CopyButton text={d} />
      </div>
    </ToolSurface>
  );
}

export function RobotsTxtGenerator() {
  const [allowAll, setAllowAll] = useState(true);
  const [sitemap, setSitemap] = useState("https://example.com/sitemap.xml");
  const out = allowAll
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}`
    : `User-agent: *\nDisallow: /`;

  return (
    <ToolSurface title="robots.txt Generator">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
          <input type="checkbox" checked={allowAll} onChange={(e) => setAllowAll(e.target.checked)} />
          Allow all search crawlers
        </label>
        <CopyButton text={out} />
      </div>
      {allowAll ? (
        <Field label="Sitemap URL">
          <input value={sitemap} onChange={(e) => setSitemap(e.target.value)} className="w-full font-mono text-sm" />
        </Field>
      ) : null}
      <textarea readOnly value={out} rows={5} className="w-full font-mono text-xs" aria-label="robots.txt output" />
    </ToolSurface>
  );
}

export function XmlSitemapGenerator() {
  const [base, setBase] = useState("https://example.com");
  const [urls, setUrls] = useState("/\n/about\n/tools/pdf-merger\n/tools/word-counter");

  const out = useMemo(() => {
    const origin = base.replace(/\/+$/, "");
    const lines = urls.split("\n").map((l) => l.trim()).filter(Boolean);
    const body = lines
      .map((path) => {
        const loc = path.startsWith("http") ? path : `${origin}${path.startsWith("/") ? "" : "/"}${path}`;
        return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`;
      })
      .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;
  }, [base, urls]);

  return (
    <ToolSurface title="XML Sitemap Generator">
      <Field label="Base Domain">
        <input value={base} onChange={(e) => setBase(e.target.value)} className="w-full font-mono text-sm" />
      </Field>
      <Field label="Relative Paths or Full URLs (one per line)">
        <textarea value={urls} onChange={(e) => setUrls(e.target.value)} rows={5} className="w-full font-mono text-xs" />
      </Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">sitemap.xml Output</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={10} className="w-full font-mono text-xs" aria-label="XML sitemap output" />
      </div>
    </ToolSurface>
  );
}

export function SchemaJsonldFaq() {
  const [rows, setRows] = useState("Is ToolkitPro free?|Yes, every browser tool is free to use.\nAre files uploaded?|No, processing runs locally in your browser.");

  const out = useMemo(() => {
    const faq = rows
      .split("\n")
      .map((l) => {
        const [q, a] = l.split("|").map((x) => x?.trim() ?? "");
        return q && a ? { "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } } : null;
      })
      .filter(Boolean);
    return JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq }, null, 2);
  }, [rows]);

  return (
    <ToolSurface title="FAQ Schema (JSON-LD) Generator">
      <Field label="Q&A Rows (format: Question | Answer)">
        <textarea value={rows} onChange={(e) => setRows(e.target.value)} rows={4} className="w-full font-mono text-xs" />
      </Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">JSON-LD Markup</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={11} className="w-full font-mono text-xs" aria-label="JSON-LD output" />
      </div>
    </ToolSurface>
  );
}

export function SeoUrlChecker() {
  const [u, setU] = useState("https://toolkitpro.org/tools/pdf-merger");
  const tips: string[] = [];
  let valid = true;
  try {
    const x = new URL(u);
    if (x.protocol !== "https:") tips.push("Use HTTPS instead of HTTP for trust and search ranking.");
    if (x.pathname !== x.pathname.toLowerCase()) tips.push("Prefer lowercase paths to avoid duplicate URL issues.");
    if (x.pathname.includes("_")) tips.push("Use hyphens (-) instead of underscores (_) between words.");
    if (x.pathname.length > 75) tips.push("URL path is fairly long—keep slugs concise and descriptive.");
  } catch {
    valid = false;
    tips.push("Enter a valid full URL including https://");
  }

  return (
    <ToolSurface title="SEO Friendly URL Checker">
      <Field label="URL to Inspect">
        <input value={u} onChange={(e) => setU(e.target.value)} className="w-full font-mono text-sm" />
      </Field>
      <div className={`rounded-xl border p-4 text-sm ${tips.length === 0 ? "border-emerald-200 bg-emerald-50/70 text-emerald-900" : "border-amber-200 bg-amber-50/70 text-amber-900"}`}>
        {tips.length === 0 && valid ? (
          <p className="font-medium">Clean, SEO-friendly URL structure (HTTPS, lowercase, hyphenated).</p>
        ) : (
          <ul className="list-inside list-disc space-y-1">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        )}
      </div>
    </ToolSurface>
  );
}

export function HeadingAnalyzer() {
  const [html, setHtml] = useState("<h1>Main Page Title</h1>\n<h2>Section Overview</h2>\n<h3>Detailed Subtopic</h3>");
  const levels = useMemo(() => {
    if (typeof window === "undefined") return [];
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((el) => ({
      tag: el.tagName,
      depth: Number(el.tagName.slice(1)),
      text: el.textContent?.trim() || "(empty)",
    }));
  }, [html]);

  return (
    <ToolSurface title="Heading Hierarchy Analyzer">
      <Field label="HTML Snippet">
        <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={5} className="w-full font-mono text-xs" />
      </Field>
      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        {levels.length === 0 ? (
          <p className="text-xs text-stone-500">No headings (h1–h6) detected in snippet.</p>
        ) : (
          <ul className="space-y-1.5 text-sm">
            {levels.map((l, idx) => (
              <li key={idx} style={{ paddingLeft: `${(l.depth - 1) * 16}px` }} className="flex items-center gap-2">
                <span className="rounded bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-bold text-stone-800">{l.tag}</span>
                <span className="text-stone-800">{l.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ToolSurface>
  );
}

export function SerpSnippetPreview() {
  const [t, setT] = useState("ToolkitPro — 126+ Free Browser Tools for PDF, Image & SEO");
  const [url, setUrl] = useState("https://toolkitpro.org/tools/pdf-merger");
  const [d, setD] = useState(
    "Merge PDFs, compress photos, preview SERP snippets, format JSON, and create invoices — fast, private processing in your browser.",
  );

  return (
    <ToolSurface title="Google SERP Snippet Preview">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={`Title (${t.length}/60)`}>
          <input value={t} onChange={(e) => setT(e.target.value)} className="w-full" />
        </Field>
        <Field label="Display URL">
          <input value={url} onChange={(e) => setUrl(e.target.value)} className="w-full font-mono text-xs" />
        </Field>
      </div>
      <Field label={`Meta Description (${d.length}/160)`}>
        <textarea value={d} onChange={(e) => setD(e.target.value)} rows={3} className="w-full" />
      </Field>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-subtle">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">Desktop Google Preview</p>
        <div className="mt-3 max-w-[600px]">
          <p className="truncate text-xs text-stone-700">{url.replace(/^https?:\/\//, "").replace(/\//g, " › ")}</p>
          <p className="mt-0.5 line-clamp-1 text-xl font-normal text-[#1a0dab] hover:underline">
            {t.length > 62 ? `${t.slice(0, 60)}…` : t}
          </p>
          <p className="mt-1 line-clamp-2 text-sm leading-snug text-[#4d5156]">
            {d.length > 162 ? `${d.slice(0, 158)}…` : d}
          </p>
        </div>
      </div>
    </ToolSurface>
  );
}

export function CanonicalTagGenerator() {
  const [u, setU] = useState("https://toolkitpro.org/tools/pdf-merger");
  const out = `<link rel="canonical" href="${escapeHtml(u)}" />`;
  return (
    <ToolSurface title="Canonical Tag Generator">
      <Field label="Canonical URL">
        <input value={u} onChange={(e) => setU(e.target.value)} className="w-full font-mono text-sm" />
      </Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">HTML Tag</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={2} className="w-full font-mono text-xs" aria-label="Canonical tag" />
      </div>
    </ToolSurface>
  );
}

export function HreflangGenerator() {
  const [base, setBase] = useState("https://example.com");
  const [path, setPath] = useState("/about");
  const origin = base.replace(/\/+$/, "");
  const out = [
    `<link rel="alternate" hreflang="en-US" href="${origin}/en${path}" />`,
    `<link rel="alternate" hreflang="es-ES" href="${origin}/es${path}" />`,
    `<link rel="alternate" hreflang="x-default" href="${origin}${path}" />`,
  ].join("\n");

  return (
    <ToolSurface title="Hreflang Tag Generator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Site Origin"><input value={base} onChange={(e) => setBase(e.target.value)} className="w-full font-mono text-sm" /></Field>
        <Field label="Page Path"><input value={path} onChange={(e) => setPath(e.target.value)} className="w-full font-mono text-sm" /></Field>
      </div>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">Hreflang Tags</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={4} className="w-full font-mono text-xs" aria-label="Hreflang output" />
      </div>
    </ToolSurface>
  );
}

export function TwitterCardGenerator() {
  const [title, setTitle] = useState("ToolkitPro — Free Online Tools");
  const [desc, setDesc] = useState("Fast, private browser utilities for PDFs, images, SEO, and developers.");
  const [img, setImg] = useState("https://toolkitpro.org/opengraph-image.jpg");
  const out = [
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(desc)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(img)}" />`,
  ].join("\n");

  return (
    <ToolSurface title="Twitter / X Card Meta Generator">
      <Field label="Title"><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full" /></Field>
      <Field label="Description"><input value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full" /></Field>
      <Field label="Image URL"><input value={img} onChange={(e) => setImg(e.target.value)} className="w-full font-mono text-xs" /></Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-600">Meta Tags</span>
          <CopyButton text={out} />
        </div>
        <textarea readOnly value={out} rows={5} className="w-full font-mono text-xs" aria-label="Twitter card output" />
      </div>
    </ToolSurface>
  );
}
