"use client";

import CryptoJS from "crypto-js";
import yaml from "js-yaml";
import { parse as parseToml } from "toml";
import { useEffect, useMemo, useState } from "react";
import { CopyButton, Field, GhostButton, PrimaryButton, ToolSurface } from "../ui-shell";

function formatXmlString(xml: string, indent = "  "): string {
  const normalized = xml.replace(/>\s*</g, "><").trim();
  const tokens = normalized.replace(/(>)(<)(\/*)/g, "$1\n$2$3").split("\n");
  let pad = 0;
  return tokens
    .map((line) => {
      let currentPad = pad;
      if (/^<\/\w/.test(line)) {
        pad = Math.max(0, pad - 1);
        currentPad = pad;
      } else if (/^<\w[^>]*[^/]>.*$/.test(line) && !/<\/\w[^>]*>$/.test(line)) {
        pad += 1;
      }
      return `${indent.repeat(currentPad)}${line}`;
    })
    .join("\n");
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

function base64ToUtf8(b64: string): string {
  const clean = b64.trim().replace(/-/g, "+").replace(/_/g, "/");
  const padded = clean + "=".repeat((4 - (clean.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function JsonFormatter() {
  const [inTxt, setInTxt] = useState('{"name":"ToolkitPro","tools":126,"private":true,"categories":["pdf","image","seo","developer"]}');
  const [indent, setIndent] = useState(2);
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const format = (spaces = indent) => {
    try {
      setErr("");
      setOut(JSON.stringify(JSON.parse(inTxt), null, spaces));
    } catch (e) {
      setErr((e as Error).message);
      setOut("");
    }
  };

  useEffect(() => {
    format(2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ToolSurface title="JSON Formatter & Validator">
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">Input JSON</span>
            <button
              type="button"
              onClick={() => { setInTxt(""); setOut(""); setErr(""); }}
              className="inline-flex items-center rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-950"
            >
              Clear
            </button>
          </div>
          <textarea
            value={inTxt}
            onChange={(e) => setInTxt(e.target.value)}
            rows={10}
            className="w-full font-mono text-[13px]"
            placeholder='{"key": "value"}'
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">Formatted Output</span>
            <CopyButton text={out} />
          </div>
          <textarea
            readOnly
            value={out}
            rows={10}
            className="w-full font-mono text-[13px]"
            aria-label="Formatted JSON output"
          />
        </div>
      </div>

      {err ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
          Syntax error: {err}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2.5">
        <PrimaryButton onClick={() => format(indent)}>Format JSON</PrimaryButton>
        <GhostButton onClick={() => format(0)}>Minify</GhostButton>
        <div className="ml-auto flex items-center gap-2 text-xs text-stone-600">
          <span>Indent:</span>
          {[2, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setIndent(n);
                format(n);
              }}
              className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                indent === n ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-700"
              }`}
            >
              {n} spaces
            </button>
          ))}
        </div>
      </div>
    </ToolSurface>
  );
}

export function JsonMinifier() {
  const [inTxt, setInTxt] = useState('{\n  "tool": "ToolkitPro",\n  "version": 2,\n  "fast": true\n}');
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const go = () => {
    try {
      setErr("");
      setOut(JSON.stringify(JSON.parse(inTxt)));
    } catch (e) {
      setErr((e as Error).message);
      setOut("");
    }
  };

  useEffect(() => {
    go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saved = inTxt.length > 0 && out.length > 0 ? Math.max(0, Math.round(((inTxt.length - out.length) / inTxt.length) * 100)) : 0;

  return (
    <ToolSurface title="JSON Minifier">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={7} className="w-full font-mono text-[13px]" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PrimaryButton onClick={go}>Minify JSON</PrimaryButton>
        <div className="flex items-center gap-3">
          {out ? <span className="text-xs font-medium text-emerald-700">Saved ~{saved}% ({out.length} chars)</span> : null}
          <CopyButton text={out} />
        </div>
      </div>
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <textarea readOnly value={out} rows={4} className="w-full font-mono text-xs" aria-label="Minified JSON output" />
    </ToolSurface>
  );
}

export function XmlFormatter() {
  const [inTxt, setInTxt] = useState('<catalog><item id="1"><name>ToolkitPro</name><free>true</free></item></catalog>');
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const go = () => {
    try {
      setErr("");
      const parser = new DOMParser();
      const doc = parser.parseFromString(inTxt, "application/xml");
      const parseErr = doc.querySelector("parsererror");
      if (parseErr) throw new Error(parseErr.textContent || "Invalid XML");
      const serialized = new XMLSerializer().serializeToString(doc.documentElement);
      setOut(formatXmlString(serialized));
    } catch (e) {
      setErr((e as Error).message);
      setOut("");
    }
  };

  useEffect(() => {
    go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ToolSurface title="XML Formatter & Validator">
      <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={6} className="w-full font-mono text-[13px]" />
      <div className="flex items-center justify-between gap-2">
        <PrimaryButton onClick={go}>Pretty Print XML</PrimaryButton>
        <CopyButton text={out} />
      </div>
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <textarea readOnly value={out} rows={8} className="w-full font-mono text-xs" aria-label="Formatted XML output" />
    </ToolSurface>
  );
}

export function YamlToJson() {
  const [inTxt, setInTxt] = useState("name: ToolkitPro\nversion: 2\nfeatures:\n  - browser-native\n  - private");
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const go = () => {
    try {
      setErr("");
      setOut(JSON.stringify(yaml.load(inTxt), null, 2));
    } catch (e) {
      setErr((e as Error).message);
      setOut("");
    }
  };

  useEffect(() => {
    go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ToolSurface title="YAML to JSON Converter">
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="YAML Input">
          <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={9} className="w-full font-mono text-[13px]" />
        </Field>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">JSON Output</span>
            <CopyButton text={out} />
          </div>
          <textarea readOnly value={out} rows={9} className="w-full font-mono text-[13px]" aria-label="JSON output" />
        </div>
      </div>
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <PrimaryButton onClick={go}>Convert YAML → JSON</PrimaryButton>
    </ToolSurface>
  );
}

export function TomlToJson() {
  const [inTxt, setInTxt] = useState('[app]\nname = "ToolkitPro"\nversion = "2.0"\nprivate = true');
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const go = () => {
    try {
      setErr("");
      setOut(JSON.stringify(parseToml(inTxt), null, 2));
    } catch (e) {
      setErr((e as Error).message);
      setOut("");
    }
  };

  useEffect(() => {
    go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ToolSurface title="TOML to JSON Converter">
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="TOML Input">
          <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={9} className="w-full font-mono text-[13px]" />
        </Field>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">JSON Output</span>
            <CopyButton text={out} />
          </div>
          <textarea readOnly value={out} rows={9} className="w-full font-mono text-[13px]" aria-label="JSON output" />
        </div>
      </div>
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <PrimaryButton onClick={go}>Convert TOML → JSON</PrimaryButton>
    </ToolSurface>
  );
}

export function CssMinifier() {
  const [inTxt, setInTxt] = useState("/* Main container */\nbody {\n  color: #111827;\n  background: #fafaf9;\n  margin: 0;\n}\n");
  const out = useMemo(
    () =>
      inTxt
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .replace(/\s*([{}:;,>+~])\s*/g, "$1")
        .replace(/;}/g, "}")
        .trim(),
    [inTxt],
  );
  const pct = inTxt.length ? Math.max(0, Math.round(((inTxt.length - out.length) / inTxt.length) * 100)) : 0;

  return (
    <ToolSurface title="CSS Minifier">
      <Field label="CSS Input">
        <textarea value={inTxt} onChange={(e) => setInTxt(e.target.value)} rows={7} className="w-full font-mono text-[13px]" />
      </Field>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-emerald-700">Reduced by {pct}% ({out.length} bytes)</span>
        <CopyButton text={out} />
      </div>
      <textarea readOnly value={out} rows={4} className="w-full font-mono text-xs" aria-label="Minified CSS output" />
    </ToolSurface>
  );
}

export function Base64Encoder() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [t, setT] = useState("ToolkitPro — fast browser utilities");
  const { out, err } = useMemo(() => {
    try {
      return {
        out: mode === "enc" ? utf8ToBase64(t) : base64ToUtf8(t),
        err: "",
      };
    } catch (e) {
      return { out: "", err: (e as Error).message };
    }
  }, [mode, t]);

  return (
    <ToolSurface title="Base64 Encode / Decode (UTF-8 Safe)">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
          <button
            type="button"
            onClick={() => setMode("enc")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "enc" ? "bg-stone-900 text-white" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Encode to Base64
          </button>
          <button
            type="button"
            onClick={() => setMode("dec")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "dec" ? "bg-stone-900 text-white" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Decode Base64
          </button>
        </div>
        <div className="flex items-center gap-2">
          <GhostButton
            onClick={() => {
              if (out) {
                setT(out);
                setMode(mode === "enc" ? "dec" : "enc");
              }
            }}
            className="!min-h-0 !px-3 !py-1.5 !text-xs"
          >
            Swap
          </GhostButton>
          <CopyButton text={out} />
        </div>
      </div>

      <Field label={mode === "enc" ? "Plain Text" : "Base64 String"}>
        <textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="w-full font-mono text-[13px]" />
      </Field>
      {err ? <p className="text-xs font-medium text-red-600">Decode error: {err}</p> : null}
      <Field label={mode === "enc" ? "Base64 Output" : "Decoded UTF-8 Text"}>
        <textarea readOnly value={out} rows={5} className="w-full font-mono text-[13px]" aria-label="Base64 result" />
      </Field>
    </ToolSurface>
  );
}

export function UrlEncoder() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [t, setT] = useState("https://toolkitpro.org/tools?q=pdf merger&sort=popular");

  const { out, err } = useMemo(() => {
    try {
      return {
        out: mode === "enc" ? encodeURIComponent(t) : decodeURIComponent(t),
        err: "",
      };
    } catch {
      return { out: "", err: "Invalid percent-encoded sequence in input." };
    }
  }, [mode, t]);

  return (
    <ToolSurface title="URL Encode / Decode">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
          <button
            type="button"
            onClick={() => setMode("enc")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "enc" ? "bg-stone-900 text-white" : "text-stone-600"
            }`}
          >
            Encode
          </button>
          <button
            type="button"
            onClick={() => setMode("dec")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "dec" ? "bg-stone-900 text-white" : "text-stone-600"
            }`}
          >
            Decode
          </button>
        </div>
        <CopyButton text={out} />
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={4} className="w-full font-mono text-[13px]" />
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <textarea readOnly value={out} rows={4} className="w-full font-mono text-[13px]" aria-label="URL result" />
    </ToolSurface>
  );
}

export function HtmlEncoder() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [t, setT] = useState('<div class="card">Hello & welcome to "ToolkitPro"</div>');

  const out = useMemo(() => {
    if (mode === "enc") {
      return t
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }
    if (typeof document === "undefined") return t;
    const el = document.createElement("textarea");
    el.innerHTML = t;
    return el.value;
  }, [mode, t]);

  return (
    <ToolSurface title="HTML Entity Encoder / Decoder">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
          <button
            type="button"
            onClick={() => setMode("enc")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "enc" ? "bg-stone-900 text-white" : "text-stone-600"
            }`}
          >
            Escape HTML
          </button>
          <button
            type="button"
            onClick={() => setMode("dec")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === "dec" ? "bg-stone-900 text-white" : "text-stone-600"
            }`}
          >
            Unescape Entities
          </button>
        </div>
        <CopyButton text={out} />
      </div>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={4} className="w-full font-mono text-[13px]" />
      <textarea readOnly value={out} rows={4} className="w-full font-mono text-[13px]" aria-label="HTML result" />
    </ToolSurface>
  );
}

export function HashGenerator() {
  const [t, setT] = useState("toolkitpro");
  const [hashes, setHashes] = useState<{ label: string; value: string }[]>([]);

  useEffect(() => {
    let active = true;
    const run = async () => {
      const enc = new TextEncoder().encode(t);
      const toHex = (buf: ArrayBuffer) =>
        Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      const [s256, s512, s1] = await Promise.all([
        crypto.subtle.digest("SHA-256", enc),
        crypto.subtle.digest("SHA-512", enc),
        crypto.subtle.digest("SHA-1", enc),
      ]);
      const md5 = CryptoJS.MD5(t).toString();
      if (!active) return;
      setHashes([
        { label: "SHA-256", value: toHex(s256) },
        { label: "SHA-512", value: toHex(s512) },
        { label: "SHA-1", value: toHex(s1) },
        { label: "MD5", value: md5 },
      ]);
    };
    void run();
    return () => {
      active = false;
    };
  }, [t]);

  return (
    <ToolSurface title="Cryptographic Hash Generator">
      <Field label="Input Text">
        <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="w-full font-mono text-[13px]" />
      </Field>
      <div className="space-y-2.5">
        {hashes.map((h) => (
          <div key={h.label} className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{h.label}</span>
              <CopyButton text={h.value} />
            </div>
            <p className="mt-1.5 break-all font-mono text-xs text-stone-900">{h.value}</p>
          </div>
        ))}
      </div>
    </ToolSurface>
  );
}

export function UuidGenerator() {
  const [n, setN] = useState(5);
  const [upper, setUpper] = useState(false);
  const [out, setOut] = useState("");

  const generate = (count = n, isUpper = upper) => {
    const safe = Math.min(100, Math.max(1, Number(count) || 1));
    const rows = Array.from({ length: safe }, () => {
      const id = crypto.randomUUID();
      return isUpper ? id.toUpperCase() : id;
    });
    setOut(rows.join("\n"));
  };

  useEffect(() => {
    generate(5, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ToolSurface title="UUID v4 Bulk Generator">
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-32">
          <Field label="Count (1–100)">
            <input
              type="number"
              min={1}
              max={100}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full font-mono"
            />
          </Field>
        </div>
        <label className="mb-2.5 flex items-center gap-2 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={upper}
            onChange={(e) => {
              setUpper(e.target.checked);
              generate(n, e.target.checked);
            }}
          />
          Uppercase
        </label>
        <div className="ml-auto flex items-center gap-2">
          <PrimaryButton onClick={() => generate(n, upper)}>Generate</PrimaryButton>
          <CopyButton text={out} label="Copy all" />
        </div>
      </div>
      <textarea readOnly value={out} rows={7} className="w-full font-mono text-[13px]" aria-label="Generated UUIDs" />
    </ToolSurface>
  );
}

export function RegexTester() {
  const [pat, setPat] = useState("\\b[A-Z][a-z]+\\b");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("Hello ToolkitPro! Fast Browser Tools in 2026.");

  const result = useMemo(() => {
    if (!pat) return { matches: [] as { match: string; index: number }[], error: "" };
    try {
      const re = new RegExp(pat, flags);
      const matches: { match: string; index: number }[] = [];
      if (re.global) {
        for (const m of text.matchAll(re)) {
          matches.push({ match: m[0], index: m.index ?? 0 });
          if (matches.length >= 200) break;
        }
      } else {
        const m = re.exec(text);
        if (m) matches.push({ match: m[0], index: m.index });
      }
      return { matches, error: "" };
    } catch (e) {
      return { matches: [] as { match: string; index: number }[], error: (e as Error).message };
    }
  }, [pat, flags, text]);

  return (
    <ToolSurface title="JavaScript Regex Tester">
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="sm:col-span-3">
          <Field label="Pattern">
            <input value={pat} onChange={(e) => setPat(e.target.value)} className="w-full font-mono" />
          </Field>
        </div>
        <Field label="Flags (g, i, m)">
          <input value={flags} onChange={(e) => setFlags(e.target.value)} className="w-full font-mono" />
        </Field>
      </div>
      <Field label="Test String">
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className="w-full font-mono text-[13px]" />
      </Field>
      {result.error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
          {result.error}
        </p>
      ) : (
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
          <p className="text-xs font-semibold text-stone-600">
            Matches found: <span className="text-stone-950 tabular-nums">{result.matches.length}</span>
          </p>
          {result.matches.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {result.matches.map((m, i) => (
                <span
                  key={`${m.index}-${i}`}
                  className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-xs text-blue-900"
                >
                  {m.match || "(empty)"}
                  <span className="text-[10px] text-blue-500">@{m.index}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-1.5 text-xs text-stone-500">No matches in test string.</p>
          )}
        </div>
      )}
    </ToolSurface>
  );
}

export function JwtDecoder() {
  const [t, setT] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQyIiwibmFtZSI6IlRvb2xraXRQcm8iLCJpYXQiOjE3MzU2ODk2MDB9.signature",
  );

  const parsed = useMemo(() => {
    try {
      const parts = t.trim().split(".");
      if (parts.length < 2) throw new Error("JWT must have at least header and payload segments.");
      const header = JSON.parse(base64ToUtf8(parts[0]));
      const payload = JSON.parse(base64ToUtf8(parts[1]));
      return {
        headerJson: JSON.stringify(header, null, 2),
        payloadJson: JSON.stringify(payload, null, 2),
        exp: typeof payload.exp === "number" ? new Date(payload.exp * 1000).toLocaleString() : null,
        error: "",
      };
    } catch (e) {
      return { headerJson: "", payloadJson: "", exp: null, error: (e as Error).message };
    }
  }, [t]);

  return (
    <ToolSurface title="JWT Decoder (Client-Side Inspector)">
      <Field label="Encoded JWT">
        <textarea value={t} onChange={(e) => setT(e.target.value)} rows={3} className="w-full font-mono text-xs" />
      </Field>
      {parsed.error ? (
        <p className="text-xs font-medium text-red-600">{parsed.error}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-600">Header</span>
              <CopyButton text={parsed.headerJson} />
            </div>
            <pre className="max-h-60 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-3.5 font-mono text-xs text-stone-900">
              {parsed.headerJson}
            </pre>
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-600">Payload</span>
              <CopyButton text={parsed.payloadJson} />
            </div>
            <pre className="max-h-60 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-3.5 font-mono text-xs text-stone-900">
              {parsed.payloadJson}
            </pre>
          </div>
        </div>
      )}
      {parsed.exp ? (
        <p className="text-xs text-stone-600">
          Token expiration (<code>exp</code>): <strong className="text-stone-900">{parsed.exp}</strong>
        </p>
      ) : null}
    </ToolSurface>
  );
}

export function TimestampConverter() {
  const [v, setV] = useState(() => String(Math.floor(Date.now() / 1000)));
  const parsed = useMemo(() => {
    const num = Number(v.trim());
    if (!v.trim() || Number.isNaN(num)) return null;
    const ms = Math.abs(num) > 1e11 ? num : num * 1000;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return null;
    return {
      iso: d.toISOString(),
      local: d.toLocaleString(),
      utc: d.toUTCString(),
      seconds: Math.floor(ms / 1000),
      millis: Math.floor(ms),
    };
  }, [v]);

  return (
    <ToolSurface title="Unix Timestamp Converter">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[220px] flex-1">
          <Field label="Unix Timestamp (seconds or milliseconds)">
            <input value={v} onChange={(e) => setV(e.target.value)} className="w-full font-mono" />
          </Field>
        </div>
        <GhostButton onClick={() => setV(String(Math.floor(Date.now() / 1000)))}>Use Current Time</GhostButton>
      </div>
      {parsed ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: "ISO 8601 (UTC)", val: parsed.iso },
            { label: "Local Time", val: parsed.local },
            { label: "Unix Seconds", val: String(parsed.seconds) },
            { label: "Unix Milliseconds", val: String(parsed.millis) },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 p-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{row.label}</p>
                <p className="mt-0.5 truncate font-mono text-xs font-medium text-stone-900">{row.val}</p>
              </div>
              <CopyButton text={row.val} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-red-600">Enter a valid numeric Unix timestamp.</p>
      )}
    </ToolSurface>
  );
}

const CRON_PRESETS: Record<string, string> = {
  "* * * * *": "Every minute",
  "*/15 * * * *": "Every 15 minutes",
  "0 * * * *": "Every hour on the hour",
  "0 */6 * * *": "Every 6 hours",
  "0 0 * * *": "Daily at midnight (00:00)",
  "0 9 * * 1-5": "At 09:00 Monday through Friday",
  "0 9 * * 1": "At 09:00 every Monday",
  "0 0 1 * *": "Monthly on the 1st at midnight",
};

function explainCron(expr: string): string {
  const trimmed = expr.trim();
  if (CRON_PRESETS[trimmed]) return CRON_PRESETS[trimmed];
  const parts = trimmed.split(/\s+/);
  if (parts.length !== 5) return "Expected 5 space-separated fields: minute hour day-of-month month day-of-week.";
  const [min, hr, dom, mon, dow] = parts;
  const desc = [
    min === "*" ? "every minute" : min.startsWith("*/") ? `every ${min.slice(2)} minutes` : `at minute ${min}`,
    hr === "*" ? "of every hour" : hr.startsWith("*/") ? `every ${hr.slice(2)} hours` : `at hour ${hr}`,
    dom === "*" ? "" : `on day ${dom} of the month`,
    mon === "*" ? "" : `in month ${mon}`,
    dow === "*" ? "" : `on weekday ${dow}`,
  ].filter(Boolean);
  return `Runs ${desc.join(", ")}.`;
}

export function CronHelper() {
  const [c, setC] = useState("0 9 * * 1-5");
  const fields = c.trim().split(/\s+/);
  const labels = ["Minute (0–59)", "Hour (0–23)", "Day (1–31)", "Month (1–12)", "Weekday (0–6)"];

  return (
    <ToolSurface title="Cron Expression Explainer">
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex-1">
          <Field label="5-Field Cron Expression">
            <input value={c} onChange={(e) => setC(e.target.value)} className="w-full font-mono text-base" />
          </Field>
        </div>
        <CopyButton text={c} />
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Schedule Meaning</p>
        <p className="mt-1 font-display text-base font-bold text-stone-950">{explainCron(c)}</p>
      </div>

      <div className="grid grid-cols-5 gap-2 text-center">
        {labels.map((label, i) => (
          <div key={label} className="rounded-lg border border-stone-200 bg-stone-50 p-2">
            <p className="font-mono text-sm font-bold text-stone-900">{fields[i] ?? "—"}</p>
            <p className="mt-0.5 text-[10px] text-stone-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {Object.entries(CRON_PRESETS).map(([expr, desc]) => (
          <button
            key={expr}
            type="button"
            onClick={() => setC(expr)}
            className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-left text-xs transition hover:border-stone-300 hover:bg-stone-50"
          >
            <code className="font-semibold text-blue-700">{expr}</code>{" "}
            <span className="text-stone-500">· {desc}</span>
          </button>
        ))}
      </div>
    </ToolSurface>
  );
}

export function DiffChecker() {
  const [a, setA] = useState("const site = 'ToolkitPro';\nconst speed = 'fast';\nconst mode = 'legacy';");
  const [b, setB] = useState("const site = 'ToolkitPro';\nconst speed = 'instant';\nconst mode = 'browser-native';");

  const rows = useMemo(() => {
    const aa = a.split("\n");
    const bb = b.split("\n");
    const max = Math.max(aa.length, bb.length);
    const out: { type: "same" | "del" | "add"; text: string }[] = [];
    for (let i = 0; i < max; i++) {
      const x = aa[i];
      const y = bb[i];
      if (x === y) {
        out.push({ type: "same", text: x ?? "" });
      } else {
        if (x !== undefined) out.push({ type: "del", text: x });
        if (y !== undefined) out.push({ type: "add", text: y });
      }
    }
    return out;
  }, [a, b]);

  const added = rows.filter((r) => r.type === "add").length;
  const removed = rows.filter((r) => r.type === "del").length;

  return (
    <ToolSurface title="Text Diff Checker">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Original Text">
          <textarea value={a} onChange={(e) => setA(e.target.value)} rows={7} className="w-full font-mono text-xs" />
        </Field>
        <Field label="Modified Text">
          <textarea value={b} onChange={(e) => setB(e.target.value)} rows={7} className="w-full font-mono text-xs" />
        </Field>
      </div>

      <div className="flex items-center gap-3 text-xs font-semibold">
        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-emerald-700">+{added} added</span>
        <span className="rounded-md bg-red-50 px-2 py-0.5 text-red-700">-{removed} removed</span>
      </div>

      <div className="max-h-72 overflow-auto rounded-xl border border-stone-200 bg-stone-950 p-3 font-mono text-xs">
        {rows.map((r, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap px-2 py-0.5 ${
              r.type === "add"
                ? "bg-emerald-500/15 text-emerald-300"
                : r.type === "del"
                ? "bg-red-500/15 text-red-300"
                : "text-stone-400"
            }`}
          >
            {r.type === "add" ? "+ " : r.type === "del" ? "- " : "  "}
            {r.text}
          </div>
        ))}
      </div>
    </ToolSurface>
  );
}
