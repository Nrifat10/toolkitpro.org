"use client";

import { useMemo, useState } from "react";
import { Field, PrimaryButton, ToolSurface } from "../ui-shell";

const wordStats = (s: string) => {
  const trimmed = s.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = s.length;
  const noSpace = s.replace(/\s/g, "").length;
  const paras = trimmed ? trimmed.split(/\n\s*\n/).length : 0;
  const sentences = trimmed ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || (trimmed ? 1 : 0) : 0;
  const minutes = words / 200;
  return { words, chars, noSpace, paras, sentences, minutes };
};

export function WordCounter() {
  const [t, setT] = useState("ToolkitPro helps you ship faster.");
  const st = useMemo(() => wordStats(t), [t]);
  return (
    <ToolSurface title="Counts">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={8} className="w-full rounded-xl border text-sm" />
      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <li>Words: <strong>{st.words}</strong></li>
        <li>Characters: <strong>{st.chars}</strong></li>
        <li>No spaces: <strong>{st.noSpace}</strong></li>
        <li>Paragraphs: <strong>{st.paras}</strong></li>
        <li>Sentences: <strong>{st.sentences}</strong></li>
        <li>~Reading: <strong>{st.minutes.toFixed(1)} min</strong></li>
      </ul>
    </ToolSurface>
  );
}

export function CharacterCounter() {
  const [t, setT] = useState("Hello");
  return (
    <ToolSurface title="Characters">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full rounded-xl border" />
      <p className="mt-3 text-sm">With spaces: {t.length} — Without: {t.replace(/\s/g, "").length}</p>
    </ToolSurface>
  );
}

export function CaseConverter() {
  const [t, setT] = useState("ToolkitPro Online Tools");
  const modes = {
    lower: () => t.toLowerCase(),
    upper: () => t.toUpperCase(),
    title: () => t.replace(/\w\S*/g, (x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase()),
    sentence: () => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase(),
  };
  return (
    <ToolSurface title="Case">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full rounded-xl border" />
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(modes) as (keyof typeof modes)[]).map((k) => (
          <PrimaryButton key={k} onClick={() => setT(modes[k]())} className="!py-2 !text-xs capitalize">{k}</PrimaryButton>
        ))}
      </div>
    </ToolSurface>
  );
}

export function RemoveLineBreaks() {
  const [t, setT] = useState("Hello\n\nWorld");
  const out = t.replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
  return (
    <ToolSurface title="Flatten lines">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full rounded-xl border" />
      <textarea readOnly value={out} rows={3} className="mt-3 w-full rounded-xl border bg-slate-50 text-sm" />
    </ToolSurface>
  );
}

export function SortLinesAlpha() {
  const [t, setT] = useState("banana\napple\nCherry");
  const [desc, setDesc] = useState(false);
  const out = useMemo(() => {
    const lines = t.split("\n");
    lines.sort((a, b) => (desc ? b.localeCompare(a) : a.localeCompare(b)));
    return lines.join("\n");
  }, [t, desc]);
  return (
    <ToolSurface title="Sort lines">
      <label className="text-sm"><input type="checkbox" checked={desc} onChange={(e) => setDesc(e.target.checked)} /> Descending</label>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="mt-2 w-full rounded-xl border font-mono text-sm" />
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-sm" />
    </ToolSurface>
  );
}

export function DuplicateLineRemover() {
  const [t, setT] = useState("a\nb\na\nc");
  const out = useMemo(() => {
    const seen = new Set<string>();
    return t.split("\n").filter((line) => (seen.has(line) ? false : (seen.add(line), true))).join("\n");
  }, [t]);
  return (
    <ToolSurface title="Unique lines (order kept)">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full rounded-xl border font-mono text-sm" />
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-sm" />
    </ToolSurface>
  );
}

export function FindReplaceText() {
  const [t, setT] = useState("foo bar foo");
  const [find, setFind] = useState("foo");
  const [rep, setRep] = useState("baz");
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
    <ToolSurface title="Find & replace">
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Find"><input value={find} onChange={(e) => setFind(e.target.value)} className="w-full rounded border px-2 py-1 font-mono text-sm" /></Field>
        <Field label="Replace"><input value={rep} onChange={(e) => setRep(e.target.value)} className="w-full rounded border px-2 py-1 font-mono text-sm" /></Field>
      </div>
      <label className="mt-2 block text-xs"><input type="checkbox" checked={re} onChange={(e) => setRe(e.target.checked)} /> Regex mode</label>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="mt-2 w-full rounded-xl border font-mono text-sm" />
      <textarea readOnly value={out} rows={5} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-sm" />
    </ToolSurface>
  );
}

export function LoremIpsumGenerator() {
  const [n, setN] = useState(3);
  const base =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ";
  const out = Array.from({ length: n }, () => base).join("\n\n");
  return (
    <ToolSurface title="Lorem ipsum">
      <Field label="Paragraphs"><input type="number" min={1} max={30} value={n} onChange={(e) => setN(+e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <textarea readOnly value={out} rows={10} className="mt-3 w-full rounded-xl border bg-slate-50 text-sm" />
    </ToolSurface>
  );
}

export function TextToSlug() {
  const [t, setT] = useState("ToolkitPro — Official Launch!!!");
  const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <ToolSurface title="Heading to slug">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={2} className="w-full rounded-xl border" />
      <p className="mt-3 break-all font-mono text-violet-700">{slug}</p>
    </ToolSurface>
  );
}

export function AlphabetizeListTool() {
  const [t, setT] = useState("zebra, apple, mango");
  const [sep, setSep] = useState(",");
  const out = useMemo(() => {
    const parts = t.split(sep).map((x) => x.trim()).filter(Boolean).sort((a, b) => a.localeCompare(b));
    return parts.join(`${sep} `);
  }, [t, sep]);
  return (
    <ToolSurface title="Sort delimited list">
      <Field label="Separator"><input value={sep} onChange={(e) => setSep(e.target.value)} maxLength={2} className="w-24 rounded border px-2 py-1" /></Field>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border" />
      <textarea readOnly value={out} rows={2} className="mt-3 w-full rounded-xl border bg-slate-50" />
    </ToolSurface>
  );
}

export function ReverseText() {
  const [t, setT] = useState("ToolkitPro");
  const [byWord, setByWord] = useState(false);
  const out = byWord ? t.split(/\s+/).reverse().join(" ") : [...t].reverse().join("");
  return (
    <ToolSurface title="Reverse">
      <label className="text-sm"><input type="checkbox" checked={byWord} onChange={(e) => setByWord(e.target.checked)} /> By word</label>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border font-mono" />
      <textarea readOnly value={out} rows={3} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono" />
    </ToolSurface>
  );
}

export function RemoveExtraSpaces() {
  const [t, setT] = useState("too    many     gaps");
  const out = t.replace(/[ \t]+/g, " ").replace(/^[ \t]+|[ \t]+$/gm, "").trim();
  return (
    <ToolSurface title="Collapse spaces">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full rounded-xl border" />
      <textarea readOnly value={out} rows={5} className="mt-3 w-full rounded-xl border bg-slate-50" />
    </ToolSurface>
  );
}

export function ExtractEmails() {
  const [t, setT] = useState("Contact a@b.co and team@toolkitpro.org today.");
  const emails = useMemo(() => [...new Set(t.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) ?? [])], [t]);
  return (
    <ToolSurface title="Extract emails">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full rounded-xl border text-sm" />
      <ul className="mt-3 list-inside list-disc text-sm">{emails.map((e) => <li key={e}><code>{e}</code></li>)}</ul>
    </ToolSurface>
  );
}

export function ExtractUrls() {
  const [t, setT] = useState("See https://toolkitpro.org and http://example.com/path?q=1");
  const urls = useMemo(() => [...new Set(t.match(/https?:\/\/[^\s<>"']+/gi) ?? [])], [t]);
  return (
    <ToolSurface title="Extract URLs">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={4} className="w-full rounded-xl border text-sm" />
      <ul className="mt-3 list-inside list-disc break-all text-sm">{urls.map((u) => <li key={u}><code>{u}</code></li>)}</ul>
    </ToolSurface>
  );
}

export function ParagraphCounter() {
  const [t, setT] = useState("One\n\nTwo\n\nThree");
  const n = t.trim() ? t.split(/\n\s*\n/).filter((x) => x.trim()).length : 0;
  return (
    <ToolSurface title="Paragraphs">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={8} className="w-full rounded-xl border" />
      <p className="mt-3 text-lg font-medium">{n} paragraph(s)</p>
    </ToolSurface>
  );
}
