"use client";

import CryptoJS from "crypto-js";
import yaml from "js-yaml";
import { parse as parseToml } from "toml";
import { useMemo, useState } from "react";
import { Field, PrimaryButton, ToolSurface } from "../ui-shell";

export function JsonFormatter() {
  const [inTxt, setInTxt] = useState('{"hello":"ToolkitPro"}');
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");
  const go = () => {
    try {
      setErr("");
      setOut(JSON.stringify(JSON.parse(inTxt), null, 2));
    } catch (e) {
      setErr((e as Error).message);
    }
  };
  return (
    <ToolSurface title="JSON prettify">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={6} className="w-full rounded-xl border border-slate-200 font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Format</PrimaryButton>
      {err ? <p className="mt-2 text-sm text-red-600">{err}</p> : null}
      <textarea readOnly value={out} rows={8} className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm" />
    </ToolSurface>
  );
}

export function JsonMinifier() {
  const [inTxt, setInTxt] = useState('{\n  "a": 1\n}');
  const [out, setOut] = useState("");
  const go = () => {
    try {
      setOut(JSON.stringify(JSON.parse(inTxt)));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="JSON minify">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={6} className="w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Minify</PrimaryButton>
      <textarea readOnly value={out} rows={3} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function XmlFormatter() {
  const [inTxt, setInTxt] = useState("<root><item id=\"1\"/></root>");
  const [out, setOut] = useState("");
  const go = () => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(inTxt, "application/xml");
      const ser = new XMLSerializer();
      if (doc.documentElement.nodeName === "parsererror") throw new Error("Invalid XML");
      setOut(ser.serializeToString(doc.documentElement));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="XML serialize">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={6} className="w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Normalize</PrimaryButton>
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function YamlToJson() {
  const [inTxt, setInTxt] = useState("tool: ToolkitPro\nversion: 1");
  const [out, setOut] = useState("");
  const go = () => {
    try {
      setOut(JSON.stringify(yaml.load(inTxt), null, 2));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="YAML → JSON">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={8} className="w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Convert</PrimaryButton>
      <textarea readOnly value={out} rows={8} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function TomlToJson() {
  const [inTxt, setInTxt] = useState('[app]\nname = "ToolkitPro"');
  const [out, setOut] = useState("");
  const go = () => {
    try {
      setOut(JSON.stringify(parseToml(inTxt), null, 2));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="TOML → JSON">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={8} className="w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Convert</PrimaryButton>
      <textarea readOnly value={out} rows={8} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function CssMinifier() {
  const [inTxt, setInTxt] = useState("body { color: red; /*x*/ }\n");
  const out = useMemo(() => inTxt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/;\s*}/g, "}").replace(/\s*{\s*/g, "{").replace(/;\s+/g, ";").trim(), [inTxt]);
  return (
    <ToolSurface title="CSS minify (safe-ish)">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={6} className="w-full rounded-xl border font-mono text-sm" />
      <textarea readOnly value={out} rows={3} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function Base64Encoder() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [t, setT] = useState("ToolkitPro");
  const [out, setOut] = useState("");
  const go = () => {
    try {
      if (mode === "enc") setOut(btoa(unescape(encodeURIComponent(t))));
      else setOut(decodeURIComponent(escape(atob(t))));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="Base64">
      <div className="flex gap-2 text-sm">
        <label><input type="radio" checked={mode === "enc"} onChange={() => setMode("enc")} /> Encode</label>
        <label><input type="radio" checked={mode === "dec"} onChange={() => setMode("dec")} /> Decode</label>
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={4} className="mt-3 w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Run</PrimaryButton>
      <textarea readOnly value={out} rows={4} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function UrlEncoder() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [t, setT] = useState("hello world&type=a");
  const [out, setOut] = useState("");
  const go = () => {
    setOut(mode === "enc" ? encodeURIComponent(t) : decodeURIComponent(t));
  };
  return (
    <ToolSurface title="URL encode">
      <div className="flex gap-2 text-sm">
        <label><input type="radio" checked={mode === "enc"} onChange={() => setMode("enc")} /> Encode</label>
        <label><input type="radio" checked={mode === "dec"} onChange={() => setMode("dec")} /> Decode</label>
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="mt-3 w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Run</PrimaryButton>
      <textarea readOnly value={out} rows={2} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function HtmlEncoder() {
  const [t, setT] = useState("<div>Hello</div>");
  const [out, setOut] = useState("");
  const go = () => {
    const d = document.createElement("div");
    d.textContent = t;
    setOut(d.innerHTML);
  };
  return (
    <ToolSurface title="HTML escape">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={4} className="w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Escape</PrimaryButton>
      <textarea readOnly value={out} rows={3} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function HashGenerator() {
  const [t, setT] = useState("toolkitpro");
  const [sha, setSha] = useState("");
  const go = async () => {
    const enc = new TextEncoder().encode(t);
    const buf = await crypto.subtle.digest("SHA-256", enc);
    const shaHex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    const md5 = CryptoJS.MD5(t).toString();
    setSha(`SHA-256: ${shaHex}\nMD5: ${md5}`);
  };
  return (
    <ToolSurface title="Hashes">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="w-full rounded-xl border font-mono text-sm" />
      <PrimaryButton onClick={() => void go()} className="mt-3">Compute</PrimaryButton>
      <pre className="mt-3 whitespace-pre-wrap rounded-xl border bg-slate-50 p-3 text-xs">{sha}</pre>
    </ToolSurface>
  );
}

export function UuidGenerator() {
  const [n, setN] = useState(5);
  const [out, setOut] = useState("");
  const go = () => {
    const rows: string[] = [];
    for (let i = 0; i < n; i++) {
      rows.push(crypto.randomUUID());
    }
    setOut(rows.join("\n"));
  };
  return (
    <ToolSurface title="UUID v4">
      <Field label="Count">
        <input type="number" min={1} max={50} value={n} onChange={(e) => setN(+e.target.value)} className="w-full rounded-xl border px-3 py-2" />
      </Field>
      <PrimaryButton onClick={go} className="mt-3">Generate</PrimaryButton>
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded-xl border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function RegexTester() {
  const [pat, setPat] = useState("\\w+");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("Hello ToolkitPro 2026");
  const [out, setOut] = useState("");
  const go = () => {
    try {
      const re = new RegExp(pat, flags);
      const ms = Array.from(text.matchAll(re));
      setOut(ms.length ? ms.map((m) => m[0]).join(" | ") : "(no match)");
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="Regex tester">
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Pattern"><input value={pat} onChange={(e) => setPat(e.target.value)} className="w-full rounded border px-2 py-1 font-mono text-sm" /></Field>
        <Field label="Flags"><input value={flags} onChange={(e) => setFlags(e.target.value)} className="w-full rounded border px-2 py-1 font-mono text-sm" /></Field>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border text-sm" />
      <PrimaryButton onClick={go} className="mt-3">Match</PrimaryButton>
      <pre className="mt-2 text-xs text-slate-700">{out}</pre>
    </ToolSurface>
  );
}

export function JwtDecoder() {
  const [t, setT] = useState("eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0b29sa2l0In0.signature");
  const [out, setOut] = useState("");
  const go = () => {
    try {
      const [h, p] = t.split(".").slice(0, 2).map((x) => decodeURIComponent(escape(atob(x.replace(/-/g, "+").replace(/_/g, "/")))));
      setOut(JSON.stringify({ header: JSON.parse(h), payload: JSON.parse(p) }, null, 2));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="JWT payload (unsigned preview)">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="w-full rounded-xl border font-mono text-xs" />
      <PrimaryButton onClick={go} className="mt-3">Decode</PrimaryButton>
      <pre className="mt-3 max-h-64 overflow-auto rounded-xl bg-slate-50 p-3 text-xs">{out}</pre>
    </ToolSurface>
  );
}

export function TimestampConverter() {
  const [v, setV] = useState(String(Math.floor(Date.now() / 1000)));
  const [out, setOut] = useState("");
  const go = () => {
    const n = Number(v);
    const sec = v.length > 12 ? Math.floor(n / 1000) : n;
    setOut(new Date(sec * 1000).toString());
  };
  return (
    <ToolSurface title="Unix → date">
      <input value={v} onChange={(e) => setV(e.target.value)} className="w-full rounded-xl border px-3 py-2 font-mono" />
      <PrimaryButton onClick={go} className="mt-3">Convert</PrimaryButton>
      <p className="mt-2 font-mono text-sm">{out}</p>
    </ToolSurface>
  );
}

const CRON_HINTS: Record<string, string> = {
  "0 0 * * *": "Daily at midnight",
  "0 9 * * 1": "9 AM every Monday",
  "*/15 * * * *": "Every 15 minutes",
  "0 */6 * * *": "Every 6 hours on the hour",
};

export function CronHelper() {
  const [c, setC] = useState("0 9 * * 1");
  const hint = CRON_HINTS[c.trim()] ?? "Five fields: minute hour day month weekday. Verify with your scheduler docs.";
  return (
    <ToolSurface title="Cron cheat sheet">
      <input value={c} onChange={(e) => setC(e.target.value)} className="w-full rounded-xl border px-3 py-2 font-mono" />
      <p className="mt-3 text-sm text-slate-700">{hint}</p>
      <ul className="mt-2 list-inside list-disc text-xs text-slate-500">
        {Object.entries(CRON_HINTS).map(([k, v]) => (
          <li key={k}><code>{k}</code> — {v}</li>
        ))}
      </ul>
    </ToolSurface>
  );
}

export function DiffChecker() {
  const [a, setA] = useState("line one\nline two");
  const [b, setB] = useState("line one\nline changed");
  const out = useMemo(() => {
    const aa = a.split("\n");
    const bb = b.split("\n");
    const max = Math.max(aa.length, bb.length);
    const lines: string[] = [];
    for (let i = 0; i < max; i++) {
      const x = aa[i];
      const y = bb[i];
      if (x === y) lines.push(`  ${x ?? ""}`);
      else {
        if (x !== undefined) lines.push(`- ${x}`);
        if (y !== undefined) lines.push(`+ ${y}`);
      }
    }
    return lines.join("\n");
  }, [a, b]);
  return (
    <ToolSurface title="Line diff">
      <div className="grid gap-2 md:grid-cols-2">
        <textarea value={a} onChange={(e) => setA(e.target.value)} rows={8} className="rounded-xl border font-mono text-xs" />
        <textarea value={b} onChange={(e) => setB(e.target.value)} rows={8} className="rounded-xl border font-mono text-xs" />
      </div>
      <pre className="mt-3 max-h-64 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-green-200">{out}</pre>
    </ToolSurface>
  );
}
