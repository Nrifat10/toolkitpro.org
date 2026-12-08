"use client";

import { useMemo, useState } from "react";
import { CopyButton, Field, GhostButton, PrimaryButton, ToolSurface } from "../ui-shell";

const wordStats = (s: string) => {
  const trimmed = s.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = s.length;
  const noSpace = s.replace(/\s/g, "").length;
  const paras = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
  const sentences = trimmed ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || 1 : 0;
  const minutes = words / 200;
  return { words, chars, noSpace, paras, sentences, minutes };
};

export function WordCounter() {
  const [t, setT] = useState(
    "ToolkitPro helps you edit documents, clean text, and format data directly in your browser. Paste your draft here to check words, characters, sentences, and estimated reading time.",
  );
  const st = useMemo(() => wordStats(t), [t]);
  const cards = [
    { label: "Words", val: st.words.toLocaleString() },
    { label: "Characters", val: st.chars.toLocaleString() },
    { label: "No Spaces", val: st.noSpace.toLocaleString() },
    { label: "Sentences", val: st.sentences.toLocaleString() },
    { label: "Paragraphs", val: st.paras.toLocaleString() },
    { label: "Read Time", val: `${Math.max(0.1, st.minutes).toFixed(1)} min` },
  ];

  return (
    <ToolSurface title="Word & Character Counter">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-stone-200 bg-stone-50/80 p-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">{c.label}</p>
            <p className="mt-1 font-display text-xl font-bold text-stone-950 tabular-nums">{c.val}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-2">
        <CopyButton text={t} />
        <GhostButton onClick={() => setT("")} className="!min-h-0 !px-3 !py-1.5 !text-xs">Clear</GhostButton>
      </div>
      <textarea
        value={t}
        onChange={(e) => setT(e.target.value)}
        rows={9}
        className="w-full text-sm leading-relaxed"
        placeholder="Paste or type your text here…"
      />
    </ToolSurface>
  );
}

export function CharacterCounter() {
  const [t, setT] = useState("Check exact character counts for tweets, titles, and meta descriptions.");
  const withSpaces = t.length;
  const withoutSpaces = t.replace(/\s/g, "").length;
  return (
    <ToolSurface title="Character Counter">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-xs font-semibold uppercase text-stone-500">With Spaces</p>
          <p className="mt-1 font-display text-3xl font-bold text-stone-950 tabular-nums">{withSpaces}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-xs font-semibold uppercase text-stone-500">Without Spaces</p>
          <p className="mt-1 font-display text-3xl font-bold text-stone-950 tabular-nums">{withoutSpaces}</p>
        </div>
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full text-sm" />
      <div className="flex justify-end">
        <CopyButton text={t} />
      </div>
    </ToolSurface>
  );
}

export function CaseConverter() {
  const [t, setT] = useState("ToolkitPro online browser utilities");
  const modes: { key: string; label: string; fn: () => string }[] = [
    { key: "upper", label: "UPPERCASE", fn: () => t.toUpperCase() },
    { key: "lower", label: "lowercase", fn: () => t.toLowerCase() },
    { key: "title", label: "Title Case", fn: () => t.replace(/\w\S*/g, (x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase()) },
    { key: "sentence", label: "Sentence case", fn: () => t.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase()) },
  ];
  return (
    <ToolSurface title="Text Case Converter">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full text-sm" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {modes.map((m) => (
            <PrimaryButton key={m.key} onClick={() => setT(m.fn())} className="!min-h-0 !px-3.5 !py-2 !text-xs">
              {m.label}
            </PrimaryButton>
          ))}
        </div>
        <CopyButton text={t} />
      </div>
    </ToolSurface>
  );
}

export function RemoveLineBreaks() {
  const [t, setT] = useState("Line one from a PDF.\nLine two broken awkwardly.\n\nParagraph two.");
  const out = t.replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
  return (
    <ToolSurface title="Remove Line Breaks">
      <Field label="Input Text"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full text-sm" /></Field>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-stone-600">Cleaned Output</span>
        <CopyButton text={out} />
      </div>
      <textarea readOnly value={out} rows={4} className="w-full text-sm" aria-label="Cleaned text" />
    </ToolSurface>
  );
}

export function SortLinesAlpha() {
  const [t, setT] = useState("Banana\nApple\nCherry\nDate");
  const [desc, setDesc] = useState(false);
  const out = useMemo(() => {
    const lines = t.split("\n");
    lines.sort((a, b) => (desc ? b.localeCompare(a) : a.localeCompare(b)));
    return lines.join("\n");
  }, [t, desc]);
  return (
    <ToolSurface title="Sort Lines Alphabetically">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
          <input type="checkbox" checked={desc} onChange={(e) => setDesc(e.target.checked)} />
          Descending (Z → A)
        </label>
        <CopyButton text={out} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Input Lines"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={7} className="w-full font-mono text-sm" /></Field>
        <Field label="Sorted Output"><textarea readOnly value={out} rows={7} className="w-full font-mono text-sm" aria-label="Sorted output" /></Field>
      </div>
    </ToolSurface>
  );
}

export function DuplicateLineRemover() {
  const [t, setT] = useState("alpha\nbeta\nalpha\ngamma\nbeta");
  const { out, removed } = useMemo(() => {
    const lines = t.split("\n");
    const seen = new Set<string>();
    const unique = lines.filter((line) => (seen.has(line) ? false : (seen.add(line), true)));
    return { out: unique.join("\n"), removed: lines.length - unique.length };
  }, [t]);
  return (
    <ToolSurface title="Duplicate Line Remover">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-emerald-700">Removed {removed} duplicate line(s)</span>
        <CopyButton text={out} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Input Lines"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={7} className="w-full font-mono text-sm" /></Field>
        <Field label="Unique Lines"><textarea readOnly value={out} rows={7} className="w-full font-mono text-sm" aria-label="Unique lines" /></Field>
      </div>
    </ToolSurface>
  );
}

export function FindReplaceText() {
  const [t, setT] = useState("foo bar foo baz foo");
  const [find, setFind] = useState("foo");
  const [rep, setRep] = useState("hello");
  const [re, setRe] = useState(false);
  const out = useMemo(() => {
    if (!find) return t;
    if (re) {
      try {
        return t.replace(new RegExp(find, "g"), rep);
      } catch {
        return t;
      }
    }
    return t.split(find).join(rep);
  }, [t, find, rep, re]);
  return (
    <ToolSurface title="Find & Replace">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Find"><input value={find} onChange={(e) => setFind(e.target.value)} className="w-full font-mono text-sm" /></Field>
        <Field label="Replace With"><input value={rep} onChange={(e) => setRep(e.target.value)} className="w-full font-mono text-sm" /></Field>
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-xs font-medium text-stone-700">
          <input type="checkbox" checked={re} onChange={(e) => setRe(e.target.checked)} /> Regex mode
        </label>
        <CopyButton text={out} />
      </div>
      <Field label="Source Text"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full font-mono text-sm" /></Field>
      <Field label="Result"><textarea readOnly value={out} rows={5} className="w-full font-mono text-sm" aria-label="Replaced output" /></Field>
    </ToolSurface>
  );
}

const LOREM_PARAGRAPHS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis.",
];

export function LoremIpsumGenerator() {
  const [n, setN] = useState(3);
  const safe = Math.min(30, Math.max(1, Number(n) || 1));
  const out = Array.from({ length: safe }, (_, i) => LOREM_PARAGRAPHS[i % LOREM_PARAGRAPHS.length]).join("\n\n");
  return (
    <ToolSurface title="Lorem Ipsum Generator">
      <div className="flex items-end justify-between gap-4">
        <div className="w-40">
          <Field label="Paragraphs (1–30)">
            <input type="number" min={1} max={30} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full" />
          </Field>
        </div>
        <CopyButton text={out} label="Copy text" />
      </div>
      <textarea readOnly value={out} rows={10} className="w-full text-sm leading-relaxed" aria-label="Lorem ipsum output" />
    </ToolSurface>
  );
}

export function TextToSlug() {
  const [t, setT] = useState("ToolkitPro — Browser Native Utilities");
  const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <ToolSurface title="Text to URL Slug">
      <Field label="Input Text"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={2} className="w-full" /></Field>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
        <code className="break-all font-mono text-sm font-semibold text-blue-900">{slug}</code>
        <CopyButton text={slug} />
      </div>
    </ToolSurface>
  );
}

export function AlphabetizeListTool() {
  const [t, setT] = useState("zebra, apple, mango, banana");
  const [sep, setSep] = useState(",");
  const out = useMemo(() => {
    const parts = t.split(sep || ",").map((x) => x.trim()).filter(Boolean).sort((a, b) => a.localeCompare(b));
    return parts.join(`${sep || ","} `);
  }, [t, sep]);
  return (
    <ToolSurface title="Alphabetize Delimited List">
      <div className="flex items-end justify-between gap-3">
        <div className="w-32">
          <Field label="Separator"><input value={sep} onChange={(e) => setSep(e.target.value)} maxLength={2} className="w-full font-mono" /></Field>
        </div>
        <CopyButton text={out} />
      </div>
      <Field label="Input List"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="w-full" /></Field>
      <Field label="Sorted List"><textarea readOnly value={out} rows={3} className="w-full" aria-label="Sorted list" /></Field>
    </ToolSurface>
  );
}

export function ReverseText() {
  const [t, setT] = useState("ToolkitPro Browser Tools");
  const [byWord, setByWord] = useState(false);
  const out = byWord ? t.split(/\s+/).reverse().join(" ") : [...t].reverse().join("");
  return (
    <ToolSurface title="Reverse Text">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
          <input type="checkbox" checked={byWord} onChange={(e) => setByWord(e.target.checked)} /> Reverse by word
        </label>
        <CopyButton text={out} />
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="w-full font-mono text-sm" />
      <textarea readOnly value={out} rows={3} className="w-full font-mono text-sm" aria-label="Reversed text" />
    </ToolSurface>
  );
}

export function RemoveExtraSpaces() {
  const [t, setT] = useState("Too    many     spaces   between    words.");
  const out = t.replace(/[ \t]+/g, " ").replace(/^[ \t]+|[ \t]+$/gm, "").trim();
  return (
    <ToolSurface title="Remove Extra Spaces">
      <Field label="Input Text"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full" /></Field>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-stone-600">Cleaned Text</span>
        <CopyButton text={out} />
      </div>
      <textarea readOnly value={out} rows={5} className="w-full" aria-label="Trimmed text" />
    </ToolSurface>
  );
}

export function ExtractEmails() {
  const [t, setT] = useState("Reach hello@toolkitpro.org or support@example.com for details.");
  const emails = useMemo(() => [...new Set(t.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) ?? [])], [t]);
  return (
    <ToolSurface title="Extract Email Addresses">
      <Field label="Source Text"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full text-sm" /></Field>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-stone-600">Found {emails.length} unique email(s)</span>
        <CopyButton text={emails.join("\n")} label="Copy all" />
      </div>
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
        {emails.length ? (
          <ul className="space-y-1 font-mono text-xs text-stone-900">
            {emails.map((e) => <li key={e}>{e}</li>)}
          </ul>
        ) : (
          <p className="text-xs text-stone-500">No email addresses found.</p>
        )}
      </div>
    </ToolSurface>
  );
}

export function ExtractUrls() {
  const [t, setT] = useState("Explore https://toolkitpro.org and https://toolkitpro.org/tools/pdf-merger today.");
  const urls = useMemo(() => [...new Set(t.match(/https?:\/\/[^\s<>"']+/gi) ?? [])], [t]);
  return (
    <ToolSurface title="Extract URLs">
      <Field label="Source Text"><textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full text-sm" /></Field>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-stone-600">Found {urls.length} unique URL(s)</span>
        <CopyButton text={urls.join("\n")} label="Copy all" />
      </div>
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
        {urls.length ? (
          <ul className="space-y-1 break-all font-mono text-xs text-stone-900">
            {urls.map((u) => <li key={u}>{u}</li>)}
          </ul>
        ) : (
          <p className="text-xs text-stone-500">No URLs found.</p>
        )}
      </div>
    </ToolSurface>
  );
}

export function ParagraphCounter() {
  const [t, setT] = useState("First paragraph of your draft.\n\nSecond paragraph with supporting detail.\n\nThird concluding paragraph.");
  const n = t.trim() ? t.split(/\n\s*\n/).filter((x) => x.trim()).length : 0;
  return (
    <ToolSurface title="Paragraph Counter">
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
        <p className="text-xs font-semibold uppercase text-stone-500">Paragraph Count</p>
        <p className="mt-1 font-display text-3xl font-bold text-stone-950 tabular-nums">{n}</p>
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={8} className="w-full text-sm leading-relaxed" />
    </ToolSurface>
  );
}
