"use client";

import { useMemo, useState } from "react";
import { Field, ToolSurface } from "../ui-shell";

export function MetaTagGenerator() {
  const [title, setTitle] = useState("ToolkitPro — Free Online Tools");
  const [desc, setDesc] = useState("Merge PDFs, compress images, SEO snippets, calculators, and more.");
  const out = useMemo(
    () =>
      `<title>${escapeHtml(title)}</title>\n<meta name="description" content="${escapeHtml(desc)}" />\n<meta name="robots" content="index,follow" />`,
    [title, desc],
  );
  return (
    <ToolSurface title="Core meta">
      <Field label="Title"><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm" /></Field>
      <Field label="Description"><textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border px-3 py-2 text-sm" /></Field>
      <textarea readOnly value={out} rows={5} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export function OpenGraphGenerator() {
  const [t, setT] = useState("ToolkitPro");
  const [u, setU] = useState("https://toolkitpro.org");
  const [img, setImg] = useState("https://toolkitpro.org/og.png");
  const out = `<meta property="og:title" content="${escapeHtml(t)}" />\n<meta property="og:url" content="${escapeHtml(u)}" />\n<meta property="og:image" content="${escapeHtml(img)}" />\n<meta property="og:type" content="website" />`;
  return (
    <ToolSurface title="Open Graph">
      <Field label="og:title"><input value={t} onChange={(e) => setT(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm" /></Field>
      <Field label="og:url"><input value={u} onChange={(e) => setU(e.target.value)} className="mt-2 w-full rounded-xl border px-3 py-2 text-sm" /></Field>
      <Field label="og:image"><input value={img} onChange={(e) => setImg(e.target.value)} className="mt-2 w-full rounded-xl border px-3 py-2 text-sm" /></Field>
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function SlugGenerator() {
  const [t, setT] = useState("ToolkitPro Launch Post!!");
  const slug = t.toLowerCase().trim().replace(/['"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <ToolSurface title="Slug">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={2} className="w-full rounded-xl border text-sm" />
      <p className="mt-3 font-mono text-lg text-violet-700">{slug}</p>
    </ToolSurface>
  );
}

export function KeywordDensityChecker() {
  const [kw, setKw] = useState("toolkitpro");
  const [body, setBody] = useState("ToolkitPro builds toolkitpro-class utilities. toolkitpro is fast.");
  const stat = useMemo(() => {
    const words = body.toLowerCase().match(/\b[a-z0-9']+\b/g) ?? [];
    const k = kw.toLowerCase();
    let c = 0;
    words.forEach((w) => {
      if (w === k) c++;
    });
    const dens = words.length ? ((c / words.length) * 100).toFixed(2) : "0";
    return { count: c, words: words.length, dens };
  }, [kw, body]);
  return (
    <ToolSurface title="Keyword density">
      <Field label="Keyword"><input value={kw} onChange={(e) => setKw(e.target.value)} className="w-full rounded-xl border px-3 py-2" /></Field>
      <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={6} className="mt-2 w-full rounded-xl border text-sm" />
      <p className="mt-3 text-sm">Occurrences: {stat.count} / {stat.words} words ({stat.dens}%)</p>
    </ToolSurface>
  );
}

export function TitleLengthChecker() {
  const [t, setT] = useState("Free PDF Merger Online — ToolkitPro");
  const len = [...t].length;
  const ok = len <= 60;
  return (
    <ToolSurface title="Title length">
      <input value={t} onChange={(e) => setT(e.target.value)} className="w-full rounded-xl border px-3 py-2" />
      <p className={`mt-3 text-sm ${ok ? "text-emerald-600" : "text-amber-600"}`}>{len} characters {ok ? "(within ~60 guidance)" : "(consider shortening)"}</p>
    </ToolSurface>
  );
}

export function MetaDescriptionOptimizer() {
  const [d, setD] = useState("Merge PDF files free in your browser with ToolkitPro — fast, private tools for SEO, images, devs, and business docs.");
  const len = [...d].length;
  const ok = len >= 120 && len <= 160;
  return (
    <ToolSurface title="Meta description">
      <textarea value={d} onChange={(e) => setD(e.target.value)} rows={4} className="w-full rounded-xl border text-sm" />
      <p className={`mt-2 text-sm ${ok ? "text-emerald-600" : "text-amber-600"}`}>{len} chars {ok ? "— nice SERP window" : "— aim ~150–160"}</p>
    </ToolSurface>
  );
}

export function RobotsTxtGenerator() {
  const [allowAll, setAllowAll] = useState(true);
  const out = allowAll ? "User-agent: *\nAllow: /\nSitemap: https://toolkitpro.org/sitemap.xml" : "User-agent: *\nDisallow: /";
  return (
    <ToolSurface title="robots.txt">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={allowAll} onChange={(e) => setAllowAll(e.target.checked)} /> Allow all crawlers
      </label>
      <textarea readOnly value={out} rows={5} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function XmlSitemapGenerator() {
  const [urls, setUrls] = useState("/\n/tools/pdf-merger\n/tools/word-counter");
  const out = useMemo(() => {
    const base = "https://toolkitpro.org";
    const lines = urls.split("\n").map((l) => l.trim()).filter(Boolean);
    const body = lines
      .map((path) => {
        const loc = path.startsWith("http") ? path : `${base}${path.startsWith("/") ? "" : "/"}${path}`;
        return `  <url><loc>${escapeXml(loc)}</loc><changefreq>weekly</changefreq></url>`;
      })
      .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;
  }, [urls]);
  return (
    <ToolSurface title="XML sitemap">
      <textarea value={urls} onChange={(e) => setUrls(e.target.value)} rows={6} className="w-full rounded-xl border font-mono text-xs" />
      <textarea readOnly value={out} rows={10} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

export function SchemaJsonldFaq() {
  const [rows, setRows] = useState("Is it free?|Yes.\nWorks mobile?|Yes.");
  const out = useMemo(() => {
    const faq = rows.split("\n").map((l) => {
      const [q, a] = l.split("|").map((x) => x?.trim() ?? "");
      return q && a ? { "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } } : null;
    }).filter(Boolean);
    return JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq }, null, 2);
  }, [rows]);
  return (
    <ToolSurface title="FAQ JSON-LD">
      <p className="mb-2 text-xs text-slate-500">Lines: question|answer</p>
      <textarea value={rows} onChange={(e) => setRows(e.target.value)} rows={5} className="w-full rounded-xl border font-mono text-xs" />
      <textarea readOnly value={out} rows={12} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function SeoUrlChecker() {
  const [u, setU] = useState("https://toolkitpro.org/Tool_Page");
  const tips: string[] = [];
  try {
    const x = new URL(u);
    if (x.pathname !== x.pathname.toLowerCase()) tips.push("Prefer lowercase paths.");
    if (x.pathname.includes("_")) tips.push("Hyphens beat underscores for readability.");
    if (/[A-Z]/.test(x.pathname.slice(1))) tips.push("Mixed case segments can dilute consistency.");
  } catch {
    tips.push("Invalid URL.");
  }
  return (
    <ToolSurface title="URL sanity">
      <input value={u} onChange={(e) => setU(e.target.value)} className="w-full rounded-xl border px-3 py-2 font-mono text-sm" />
      <ul className="mt-3 list-inside list-disc text-sm">{tips.length ? tips.map((t) => <li key={t}>{t}</li>) : <li>Looks reasonable for a quick pass.</li>}</ul>
    </ToolSurface>
  );
}

export function HeadingAnalyzer() {
  const [html, setHtml] = useState("<h1>Main</h1><h2>Sub</h2><h3>Deep</h3>");
  const levels = useMemo(() => {
    if (typeof window === "undefined") return [];
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((el) => `${el.tagName}: ${el.textContent}`);
  }, [html]);
  return (
    <ToolSurface title="Heading outline">
      <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={4} className="w-full rounded-xl border font-mono text-xs" />
      <ol className="mt-3 list-inside list-decimal text-sm">{levels.map((l) => <li key={l}>{l}</li>)}</ol>
    </ToolSurface>
  );
}

export function SerpSnippetPreview() {
  const [t, setT] = useState("ToolkitPro | Free PDF & Image Tools");
  const [d, setD] = useState("Merge PDFs, compress photos, SEO utilities, calculators, and business invoices — private browser processing.");
  return (
    <ToolSurface title="SERP preview">
      <Field label="Title"><input value={t} onChange={(e) => setT(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm" /></Field>
      <Field label="Description"><textarea value={d} onChange={(e) => setD(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border text-sm" /></Field>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-lg text-blue-600 underline decoration-blue-400/50">{t}</p>
        <p className="text-xs text-emerald-700">https://toolkitpro.org › tools</p>
        <p className="mt-1 text-sm text-slate-600">{d}</p>
      </div>
    </ToolSurface>
  );
}

export function CanonicalTagGenerator() {
  const [u, setU] = useState("https://toolkitpro.org/tools/pdf-merger");
  return (
    <ToolSurface title="Canonical">
      <input value={u} onChange={(e) => setU(e.target.value)} className="w-full rounded-xl border px-3 py-2 font-mono text-sm" />
      <textarea readOnly value={`<link rel="canonical" href="${escapeHtml(u)}" />`} rows={2} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function HreflangGenerator() {
  const [path, setPath] = useState("/about");
  const out = ["en-US", "es-ES"].map((lang) => `<link rel="alternate" hreflang="${lang}" href="https://toolkitpro.org${path}?lang=${lang.split("-")[0]}" />`).join("\n");
  return (
    <ToolSurface title="Hreflang (starter)">
      <input value={path} onChange={(e) => setPath(e.target.value)} className="w-full rounded-xl border px-3 py-2" placeholder="/path" />
      <textarea readOnly value={out} rows={4} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
      <p className="mt-2 text-xs text-slate-500">Replace domains and pairs with your real localization strategy.</p>
    </ToolSurface>
  );
}

export function TwitterCardGenerator() {
  const [title, setTitle] = useState("ToolkitPro");
  const [desc, setDesc] = useState("Free tools platform.");
  const [img, setImg] = useState("https://toolkitpro.org/card.jpg");
  const out = `<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="${escapeHtml(title)}" />\n<meta name="twitter:description" content="${escapeHtml(desc)}" />\n<meta name="twitter:image" content="${escapeHtml(img)}" />`;
  return (
    <ToolSurface title="Twitter / X cards">
      <Field label="Title"><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border px-3 py-2" /></Field>
      <Field label="Description"><input value={desc} onChange={(e) => setDesc(e.target.value)} className="mt-2 w-full rounded-xl border px-3 py-2" /></Field>
      <Field label="Image URL"><input value={img} onChange={(e) => setImg(e.target.value)} className="mt-2 w-full rounded-xl border px-3 py-2" /></Field>
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}
