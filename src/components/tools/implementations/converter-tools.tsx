"use client";

import { useMemo, useState } from "react";
import { Field, ToolSurface } from "../ui-shell";

export function CelsiusFahrenheitConverter() {
  const [c, setC] = useState("0");
  const f = useMemo(() => (parseFloat(c) * 9) / 5 + 32, [c]);
  const setFromF = (fv: string) => {
    const x = parseFloat(fv);
    if (isNaN(x)) return;
    setC((((x - 32) * 5) / 9).toFixed(2));
  };
  return (
    <ToolSurface title="Temperature">
      <Field label="Celsius"><input value={c} onChange={(e) => setC(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Fahrenheit"><input value={isNaN(f) ? "" : f.toFixed(2)} onChange={(e) => setFromF(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
    </ToolSurface>
  );
}

export function MetersFeetConverter() {
  const [m, setM] = useState("1");
  const ft = useMemo(() => parseFloat(m) * 3.28084, [m]);
  const setFt = (v: string) => {
    const x = parseFloat(v);
    if (!isNaN(x)) setM((x / 3.28084).toFixed(4));
  };
  return (
    <ToolSurface title="Length">
      <Field label="Meters"><input value={m} onChange={(e) => setM(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Feet"><input value={isNaN(ft) ? "" : ft.toFixed(4)} onChange={(e) => setFt(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
    </ToolSurface>
  );
}

export function KilometersMilesConverter() {
  const [km, setKm] = useState("5");
  const mi = useMemo(() => parseFloat(km) * 0.621371, [km]);
  return (
    <ToolSurface title="km ↔ mi">
      <Field label="Kilometers"><input value={km} onChange={(e) => setKm(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Miles"><input value={isNaN(mi) ? "" : mi.toFixed(4)} onChange={(e) => setKm((parseFloat(e.target.value) / 0.621371).toFixed(4))} className="mt-2 w-full rounded border px-2 py-1" /></Field>
    </ToolSurface>
  );
}

export function KgPoundsConverter() {
  const [kg, setKg] = useState("70");
  const lb = useMemo(() => parseFloat(kg) * 2.20462, [kg]);
  return (
    <ToolSurface title="Mass">
      <Field label="Kilograms"><input value={kg} onChange={(e) => setKg(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Pounds"><input value={isNaN(lb) ? "" : lb.toFixed(3)} onChange={(e) => setKg((parseFloat(e.target.value) / 2.20462).toFixed(4))} className="mt-2 w-full rounded border px-2 py-1" /></Field>
    </ToolSurface>
  );
}

export function BytesUnitConverter() {
  const [n, setN] = useState("1048576");
  const [unit, setUnit] = useState<"B" | "KB" | "MB" | "GB">("MB");
  const table = useMemo(() => {
    const val = parseFloat(n);
    if (isNaN(val)) return null;
    const mult = unit === "B" ? 1 : unit === "KB" ? 1024 : unit === "MB" ? 1024 ** 2 : 1024 ** 3;
    const bytes = val * mult;
    return {
      B: bytes,
      KB: bytes / 1024,
      MB: bytes / 1024 ** 2,
      GB: bytes / 1024 ** 3,
    };
  }, [n, unit]);
  return (
    <ToolSurface title="Data units (1024)">
      <div className="flex gap-2">
        <input value={n} onChange={(e) => setN(e.target.value)} className="flex-1 rounded border px-2 py-1" />
        <select value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className="rounded border px-2">
          <option>B</option>
          <option>KB</option>
          <option>MB</option>
          <option>GB</option>
        </select>
      </div>
      {table ? (
        <ul className="mt-3 text-sm">
          <li>B: {table.B.toFixed(0)}</li>
          <li>KB: {table.KB.toFixed(3)}</li>
          <li>MB: {table.MB.toFixed(6)}</li>
          <li>GB: {table.GB.toFixed(9)}</li>
        </ul>
      ) : null}
    </ToolSurface>
  );
}

export function HexDecimalConverter() {
  const [dec, setDec] = useState("255");
  const hex = useMemo(() => {
    const x = parseInt(dec, 10);
    return isNaN(x) ? "" : x.toString(16).toUpperCase();
  }, [dec]);
  return (
    <ToolSurface title="Decimal ↔ hex">
      <Field label="Decimal"><input value={dec} onChange={(e) => setDec(e.target.value)} className="w-full rounded border px-2 py-1 font-mono" /></Field>
      <Field label="Hex"><input value={hex} onChange={(e) => setDec(parseInt(e.target.value.replace(/^0x/i, ""), 16).toString() || "0")} className="mt-2 w-full rounded border px-2 py-1 font-mono" /></Field>
    </ToolSurface>
  );
}

export function BinaryDecimalConverter() {
  const [dec, setDec] = useState("9");
  const bin = useMemo(() => {
    const x = parseInt(dec, 10);
    return isNaN(x) ? "" : x.toString(2);
  }, [dec]);
  return (
    <ToolSurface title="Decimal ↔ binary">
      <Field label="Decimal"><input value={dec} onChange={(e) => setDec(e.target.value)} className="w-full rounded border px-2 py-1 font-mono" /></Field>
      <Field label="Binary"><input value={bin} onChange={(e) => setDec(parseInt(e.target.value.replace(/\s/g, ""), 2).toString())} className="mt-2 w-full rounded border px-2 py-1 font-mono" /></Field>
    </ToolSurface>
  );
}

export function RgbHexConverter() {
  const [r, setR] = useState("99");
  const [g, setG] = useState("102");
  const [b, setB] = useState("241");
  const hex = useMemo(() => {
    const to = (x: string) => Math.min(255, Math.max(0, parseInt(x, 10) || 0));
    const rr = to(r);
    const gg = to(g);
    const bb = to(b);
    return "#" + [rr, gg, bb].map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase();
  }, [r, g, b]);
  const applyHex = (h: string) => {
    const m = h.replace(/^#/, "").match(/.{1,2}/g);
    if (!m || m.length < 3) return;
    setR(String(parseInt(m[0], 16)));
    setG(String(parseInt(m[1], 16)));
    setB(String(parseInt(m[2], 16)));
  };
  return (
    <ToolSurface title="RGB ↔ HEX">
      <div className="grid grid-cols-3 gap-2">
        <Field label="R"><input value={r} onChange={(e) => setR(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="G"><input value={g} onChange={(e) => setG(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="B"><input value={b} onChange={(e) => setB(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <Field label="Hex"><input value={hex} onChange={(e) => applyHex(e.target.value)} className="mt-3 w-full rounded border px-2 py-1 font-mono" /></Field>
      <div className="mt-3 h-12 w-full rounded border" style={{ backgroundColor: hex }} />
    </ToolSurface>
  );
}

export function JsonToCsv() {
  const [t, setT] = useState('[{"name":"A","qty":1},{"name":"B","qty":2}]');
  const [out, setOut] = useState("");
  const go = () => {
    try {
      const arr = JSON.parse(t);
      if (!Array.isArray(arr) || !arr.length) {
        setOut("Need JSON array of objects.");
        return;
      }
      const keys = Object.keys(arr[0]);
      const esc = (v: unknown) => {
        const s = String(v ?? "");
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      };
      setOut([keys.join(","), ...arr.map((row: Record<string, unknown>) => keys.map((k) => esc(row[k])).join(","))].join("\n"));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="JSON → CSV">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full rounded border font-mono text-xs" />
      <button type="button" onClick={go} className="mt-2 rounded-lg bg-violet-600 px-4 py-2 text-sm text-white">Convert</button>
      <textarea readOnly value={out} rows={6} className="mt-3 w-full rounded border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function CsvToJson() {
  const [t, setT] = useState("name,qty\nA,1\nB,2");
  const [out, setOut] = useState("");
  const go = () => {
    try {
      const lines = t.trim().split("\n");
      if (lines.length < 2) {
        setOut("Need header + rows.");
        return;
      }
      const headers = lines[0].split(",").map((h) => h.trim());
      const rows = lines.slice(1).map((line) => {
        const cells = line.split(",").map((c) => c.trim());
        const o: Record<string, string> = {};
        headers.forEach((h, i) => {
          o[h] = cells[i] ?? "";
        });
        return o;
      });
      setOut(JSON.stringify(rows, null, 2));
    } catch (e) {
      setOut((e as Error).message);
    }
  };
  return (
    <ToolSurface title="CSV → JSON (simple)">
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full rounded border font-mono text-xs" />
      <button type="button" onClick={go} className="mt-2 rounded-lg bg-violet-600 px-4 py-2 text-sm text-white">Convert</button>
      <textarea readOnly value={out} rows={8} className="mt-3 w-full rounded border bg-slate-50 font-mono text-xs" aria-label="Output result" />
    </ToolSurface>
  );
}

export function EpochTimeConverter() {
  const [v, setV] = useState(String(Math.floor(Date.now() / 1000)));
  const human = useMemo(() => {
    const sec = v.length > 12 ? Math.floor(parseInt(v, 10) / 1000) : parseInt(v, 10);
    if (isNaN(sec)) return "";
    return new Date(sec * 1000).toISOString();
  }, [v]);
  return (
    <ToolSurface title="Epoch">
      <input value={v} onChange={(e) => setV(e.target.value)} className="w-full rounded border px-2 py-1 font-mono" />
      <p className="mt-3 font-mono text-sm">{human}</p>
    </ToolSurface>
  );
}

const ZONES = [
  { id: "UTC", off: 0 },
  { id: "America/New_York", off: -5 },
  { id: "America/Los_Angeles", off: -8 },
  { id: "Europe/London", off: 0 },
  { id: "Europe/Paris", off: 1 },
  { id: "Asia/Tokyo", off: 9 },
  { id: "Asia/Dubai", off: 4 },
];

export function TimezoneConverter() {
  const [utc, setUtc] = useState(new Date().toISOString().slice(0, 16));
  const rows = useMemo(() => {
    const d = new Date(utc);
    if (isNaN(d.getTime())) return [];
    return ZONES.map((z) => {
      const local = new Date(d.getTime() + z.off * 3600000);
      return `${z.id}: ${local.toISOString().replace("T", " ").slice(0, 16)} (fixed offset model)`;
    });
  }, [utc]);
  return (
    <ToolSurface title="UTC anchoring (+ illustrative offsets)">
      <input type="datetime-local" value={utc} onChange={(e) => setUtc(e.target.value)} className="w-full rounded border px-2 py-2" />
      <ul className="mt-3 list-inside list-disc text-xs text-slate-600">{rows.map((r) => <li key={r}>{r}</li>)}</ul>
      <p className="mt-2 text-xs text-amber-700">DST not modeled—verify with IANA zones for production.</p>
    </ToolSurface>
  );
}

export function ReadingTimeCalculator() {
  const [t, setT] = useState("ToolkitPro ships polished utilities for daily workflows.");
  const [wpm, setWpm] = useState("200");
  const min = useMemo(() => {
    const words = t.trim().split(/\s+/).filter(Boolean).length;
    const w = parseFloat(wpm) || 200;
    return words / w;
  }, [t, wpm]);
  return (
    <ToolSurface title="Reading time">
      <Field label="WPM"><input value={wpm} onChange={(e) => setWpm(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={5} className="mt-2 w-full rounded border text-sm" />
      <p className="mt-3 font-medium">~{min.toFixed(1)} minute(s)</p>
    </ToolSurface>
  );
}

const ROMAN: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function RomanNumeralConverter() {
  const [n, setN] = useState("2026");
  const roman = useMemo(() => {
    let x = parseInt(n, 10);
    if (isNaN(x) || x <= 0 || x > 3999) return "";
    let s = "";
    for (const [v, sym] of ROMAN) {
      while (x >= v) {
        s += sym;
        x -= v;
      }
    }
    return s;
  }, [n]);
  return (
    <ToolSurface title="Arabic → Roman">
      <input value={n} onChange={(e) => setN(e.target.value)} className="w-full rounded border px-2 py-1" />
      <p className="mt-3 font-mono text-2xl text-violet-700">{roman || "Use 1–3999"}</p>
    </ToolSurface>
  );
}

const SMALL = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function chunkToWords(n: number): string {
  if (n < 20) return SMALL[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + SMALL[n % 10] : "");
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return SMALL[h] + " hundred" + (rest ? " " + chunkToWords(rest) : "");
}

export function NumberToWords() {
  const [n, setN] = useState("12450");
  const words = useMemo(() => {
    const x = parseInt(n.replace(/,/g, ""), 10);
    if (isNaN(x) || x < 0 || x > 999999999) return "Use 0–999,999,999";
    if (x === 0) return "zero";
    const scales = ["", " thousand", " million"];
    let s = "";
    let num = x;
    let i = 0;
    while (num > 0) {
      const chunk = num % 1000;
      if (chunk) {
        const part = chunkToWords(chunk) + scales[i];
        s = part + (s ? " " + s : "");
      }
      num = Math.floor(num / 1000);
      i++;
    }
    return s;
  }, [n]);
  return (
    <ToolSurface title="Integer → words (EN)">
      <input value={n} onChange={(e) => setN(e.target.value)} className="w-full rounded border px-2 py-1 font-mono" />
      <p className="mt-3 text-sm capitalize text-slate-800">{words}</p>
    </ToolSurface>
  );
}
