"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Download } from "lucide-react";
import { CopyButton, Field, GhostButton, PrimaryButton, ToolSurface } from "../ui-shell";

function downloadText(content: string, filename: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function CelsiusFahrenheitConverter() {
  const [c, setC] = useState("22");
  const cNum = parseFloat(c);
  const f = isNaN(cNum) ? "" : ((cNum * 9) / 5 + 32).toFixed(2);
  const k = isNaN(cNum) ? "" : (cNum + 273.15).toFixed(2);

  const setFromF = (fv: string) => {
    const x = parseFloat(fv);
    if (isNaN(x)) {
      setC("");
      return;
    }
    setC((((x - 32) * 5) / 9).toFixed(2));
  };

  return (
    <ToolSurface title="Temperature Converter (°C ↔ °F ↔ K)">
      <div className="grid items-end gap-4 sm:grid-cols-2">
        <Field label="Celsius (°C)">
          <input type="number" value={c} onChange={(e) => setC(e.target.value)} className="w-full font-mono text-base" />
        </Field>
        <Field label="Fahrenheit (°F)">
          <input type="number" value={f} onChange={(e) => setFromF(e.target.value)} className="w-full font-mono text-base" />
        </Field>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "Freezing 0°C", val: "0" },
            { label: "Room 22°C", val: "22" },
            { label: "Body 37°C", val: "37" },
            { label: "Boiling 100°C", val: "100" },
          ].map((p) => (
            <button
              key={p.val}
              type="button"
              onClick={() => setC(p.val)}
              className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              {p.label}
            </button>
          ))}
        </div>
        <CopyButton text={`${c}°C = ${f}°F = ${k}K`} />
      </div>

      {k ? (
        <div className="rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm text-stone-700">
          Kelvin equivalent: <strong className="font-mono text-stone-950">{k} K</strong>
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function MetersFeetConverter() {
  const [m, setM] = useState("10");
  const mNum = parseFloat(m);
  const ft = isNaN(mNum) ? "" : (mNum * 3.28084).toFixed(4);
  const inches = isNaN(mNum) ? "" : (mNum * 39.3701).toFixed(2);
  const yards = isNaN(mNum) ? "" : (mNum * 1.09361).toFixed(3);

  return (
    <ToolSurface title="Meters ↔ Feet Length Converter">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Meters (m)">
          <input type="number" value={m} onChange={(e) => setM(e.target.value)} className="w-full font-mono text-base" />
        </Field>
        <Field label="Feet (ft)">
          <input
            type="number"
            value={ft}
            onChange={(e) => {
              const x = parseFloat(e.target.value);
              setM(isNaN(x) ? "" : (x / 3.28084).toFixed(4));
            }}
            className="w-full font-mono text-base"
          />
        </Field>
      </div>
      {ft ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
            <p className="text-[11px] font-semibold uppercase text-stone-500">Inches</p>
            <p className="mt-1 font-mono text-lg font-bold text-stone-950">{inches} in</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
            <p className="text-[11px] font-semibold uppercase text-stone-500">Yards</p>
            <p className="mt-1 font-mono text-lg font-bold text-stone-950">{yards} yd</p>
          </div>
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function KilometersMilesConverter() {
  const [km, setKm] = useState("10");
  const kNum = parseFloat(km);
  const mi = isNaN(kNum) ? "" : (kNum * 0.621371).toFixed(4);
  return (
    <ToolSurface title="Kilometers ↔ Miles Converter">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Kilometers (km)">
          <input type="number" value={km} onChange={(e) => setKm(e.target.value)} className="w-full font-mono text-base" />
        </Field>
        <Field label="Miles (mi)">
          <input
            type="number"
            value={mi}
            onChange={(e) => {
              const x = parseFloat(e.target.value);
              setKm(isNaN(x) ? "" : (x / 0.621371).toFixed(4));
            }}
            className="w-full font-mono text-base"
          />
        </Field>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {["5", "10", "21.1", "42.2", "100"].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setKm(v)}
              className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              {v} km
            </button>
          ))}
        </div>
        <CopyButton text={`${km} km = ${mi} mi`} />
      </div>
    </ToolSurface>
  );
}

export function KgPoundsConverter() {
  const [kg, setKg] = useState("70");
  const kNum = parseFloat(kg);
  const lb = isNaN(kNum) ? "" : (kNum * 2.20462).toFixed(3);
  const oz = isNaN(kNum) ? "" : (kNum * 35.274).toFixed(1);
  return (
    <ToolSurface title="Kilograms ↔ Pounds Converter">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Kilograms (kg)">
          <input type="number" value={kg} onChange={(e) => setKg(e.target.value)} className="w-full font-mono text-base" />
        </Field>
        <Field label="Pounds (lb)">
          <input
            type="number"
            value={lb}
            onChange={(e) => {
              const x = parseFloat(e.target.value);
              setKg(isNaN(x) ? "" : (x / 2.20462).toFixed(4));
            }}
            className="w-full font-mono text-base"
          />
        </Field>
      </div>
      {oz ? (
        <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700">
          <span>
            Ounces: <strong className="font-mono text-stone-950">{oz} oz</strong>
          </span>
          <CopyButton text={`${kg} kg = ${lb} lb`} />
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function BytesUnitConverter() {
  const [n, setN] = useState("512");
  const [unit, setUnit] = useState<"B" | "KB" | "MB" | "GB" | "TB">("MB");
  const [binary, setBinary] = useState(true);

  const table = useMemo(() => {
    const val = parseFloat(n);
    if (isNaN(val)) return null;
    const base = binary ? 1024 : 1000;
    const idx = ["B", "KB", "MB", "GB", "TB"].indexOf(unit);
    const bytes = val * Math.pow(base, idx);
    return [
      { label: "Bytes", val: bytes.toLocaleString("en-US", { maximumFractionDigits: 0 }) },
      { label: binary ? "KiB (KB)" : "KB", val: (bytes / base).toLocaleString("en-US", { maximumFractionDigits: 4 }) },
      { label: binary ? "MiB (MB)" : "MB", val: (bytes / base ** 2).toLocaleString("en-US", { maximumFractionDigits: 4 }) },
      { label: binary ? "GiB (GB)" : "GB", val: (bytes / base ** 3).toLocaleString("en-US", { maximumFractionDigits: 6 }) },
      { label: binary ? "TiB (TB)" : "TB", val: (bytes / base ** 4).toLocaleString("en-US", { maximumFractionDigits: 8 }) },
    ];
  }, [n, unit, binary]);

  return (
    <ToolSurface title="Data Size Converter">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[160px] flex-1">
          <Field label="Value">
            <input type="number" value={n} onChange={(e) => setN(e.target.value)} className="w-full font-mono" />
          </Field>
        </div>
        <div className="w-28">
          <Field label="Unit">
            <select value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className="w-full">
              <option>B</option>
              <option>KB</option>
              <option>MB</option>
              <option>GB</option>
              <option>TB</option>
            </select>
          </Field>
        </div>
        <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
          <button
            type="button"
            onClick={() => setBinary(true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${binary ? "bg-stone-900 text-white" : "text-stone-600"}`}
          >
            IEC (1024)
          </button>
          <button
            type="button"
            onClick={() => setBinary(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${!binary ? "bg-stone-900 text-white" : "text-stone-600"}`}
          >
            SI (1000)
          </button>
        </div>
      </div>

      {table ? (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {table.map((row) => (
            <div key={row.label} className="rounded-xl border border-stone-200 bg-stone-50/80 p-3">
              <p className="text-[11px] font-semibold uppercase text-stone-500">{row.label}</p>
              <p className="mt-1 truncate font-mono text-sm font-bold text-stone-950" title={row.val}>
                {row.val}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function HexDecimalConverter() {
  const [dec, setDec] = useState("255");
  const parsed = parseInt(dec, 10);
  const hex = isNaN(parsed) ? "" : parsed.toString(16).toUpperCase();
  const bin = isNaN(parsed) ? "" : parsed.toString(2);

  return (
    <ToolSurface title="Hexadecimal ↔ Decimal Converter">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Decimal (Base 10)">
          <input value={dec} onChange={(e) => setDec(e.target.value)} className="w-full font-mono text-base" />
        </Field>
        <Field label="Hexadecimal (Base 16)">
          <input
            value={hex}
            onChange={(e) => {
              const v = parseInt(e.target.value.replace(/^0x/i, ""), 16);
              setDec(isNaN(v) ? "" : String(v));
            }}
            className="w-full font-mono text-base"
          />
        </Field>
      </div>
      {bin ? (
        <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs">
          <span className="font-mono text-stone-700">Binary: <strong className="text-stone-950">{bin}</strong></span>
          <CopyButton text={`0x${hex}`} label="Copy 0xHex" />
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function BinaryDecimalConverter() {
  const [dec, setDec] = useState("42");
  const parsed = parseInt(dec, 10);
  const bin = isNaN(parsed) ? "" : parsed.toString(2);
  const hex = isNaN(parsed) ? "" : parsed.toString(16).toUpperCase();

  return (
    <ToolSurface title="Binary ↔ Decimal Converter">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Decimal (Base 10)">
          <input value={dec} onChange={(e) => setDec(e.target.value)} className="w-full font-mono text-base" />
        </Field>
        <Field label="Binary (Base 2)">
          <input
            value={bin}
            onChange={(e) => {
              const v = parseInt(e.target.value.replace(/\s/g, ""), 2);
              setDec(isNaN(v) ? "" : String(v));
            }}
            className="w-full font-mono text-base"
          />
        </Field>
      </div>
      {hex ? (
        <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs">
          <span className="font-mono text-stone-700">Hex: <strong className="text-stone-950">0x{hex}</strong></span>
          <CopyButton text={bin} label="Copy Binary" />
        </div>
      ) : null}
    </ToolSurface>
  );
}

function rgbToHsl(r: number, g: number, b: number) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

export function RgbHexConverter() {
  const [r, setR] = useState("37");
  const [g, setG] = useState("99");
  const [b, setB] = useState("235");

  const clamp = (x: string) => Math.min(255, Math.max(0, parseInt(x, 10) || 0));
  const rr = clamp(r);
  const gg = clamp(g);
  const bb = clamp(b);
  const hex = "#" + [rr, gg, bb].map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase();
  const rgbStr = `rgb(${rr}, ${gg}, ${bb})`;
  const hslStr = rgbToHsl(rr, gg, bb);

  const applyHex = (h: string) => {
    const clean = h.replace(/^#/, "");
    if (clean.length !== 6) return;
    const m = clean.match(/.{2}/g);
    if (!m) return;
    setR(String(parseInt(m[0], 16)));
    setG(String(parseInt(m[1], 16)));
    setB(String(parseInt(m[2], 16)));
  };

  return (
    <ToolSurface title="RGB ↔ HEX ↔ HSL Color Converter">
      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <div
            className="flex h-36 w-full flex-col justify-between rounded-2xl border border-stone-200 p-4 shadow-subtle"
            style={{ backgroundColor: hex }}
          >
            <label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-stone-900 shadow-sm backdrop-blur">
              <input
                type="color"
                value={hex}
                onChange={(e) => applyHex(e.target.value)}
                className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
              />
              Pick color
            </label>
            <span className="w-fit rounded-lg bg-black/50 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur">
              {hex}
            </span>
          </div>
        </div>

        <div className="space-y-3 md:col-span-7">
          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Red (0–255)"><input type="number" min={0} max={255} value={r} onChange={(e) => setR(e.target.value)} className="w-full font-mono" /></Field>
            <Field label="Green (0–255)"><input type="number" min={0} max={255} value={g} onChange={(e) => setG(e.target.value)} className="w-full font-mono" /></Field>
            <Field label="Blue (0–255)"><input type="number" min={0} max={255} value={b} onChange={(e) => setB(e.target.value)} className="w-full font-mono" /></Field>
          </div>
          <div className="space-y-2">
            {[
              { label: "HEX", val: hex },
              { label: "RGB", val: rgbStr },
              { label: "HSL", val: hslStr },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2">
                <span className="font-mono text-xs text-stone-800">
                  <strong className="mr-2 text-stone-500">{row.label}</strong>
                  {row.val}
                </span>
                <CopyButton text={row.val} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolSurface>
  );
}

export function JsonToCsv() {
  const [t, setT] = useState('[\n  {"name": "PDF Merger", "category": "pdf", "free": true},\n  {"name": "JSON Formatter", "category": "developer", "free": true}\n]');
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const go = () => {
    try {
      setErr("");
      const arr = JSON.parse(t);
      if (!Array.isArray(arr) || !arr.length) throw new Error("Provide a non-empty JSON array of objects.");
      const keys = Array.from(new Set(arr.flatMap((row: Record<string, unknown>) => Object.keys(row || {}))));
      const esc = (v: unknown) => {
        const s = String(v ?? "");
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      };
      setOut([keys.join(","), ...arr.map((row: Record<string, unknown>) => keys.map((k) => esc(row?.[k])).join(","))].join("\n"));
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
    <ToolSurface title="JSON to CSV Converter">
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="JSON Array Input">
          <textarea value={t} onChange={(e) => setT(e.target.value)} rows={8} className="w-full font-mono text-xs" />
        </Field>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">CSV Output</span>
            <div className="flex items-center gap-1.5">
              <CopyButton text={out} />
              <GhostButton
                disabled={!out}
                onClick={() => downloadText(out, "data.csv", "text/csv")}
                className="!min-h-0 !px-2.5 !py-1.5 !text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                .csv
              </GhostButton>
            </div>
          </div>
          <textarea readOnly value={out} rows={8} className="w-full font-mono text-xs" aria-label="CSV output" />
        </div>
      </div>
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <PrimaryButton onClick={go}>
        <ArrowLeftRight className="h-4 w-4" />
        Convert to CSV
      </PrimaryButton>
    </ToolSurface>
  );
}

export function CsvToJson() {
  const [t, setT] = useState("name,category,free\nPDF Merger,pdf,true\nJSON Formatter,developer,true");
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");

  const go = () => {
    try {
      setErr("");
      const lines = t.trim().split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) throw new Error("Provide a header row plus at least one data row.");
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
      setErr((e as Error).message);
      setOut("");
    }
  };

  useEffect(() => {
    go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ToolSurface title="CSV to JSON Converter">
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="CSV Input">
          <textarea value={t} onChange={(e) => setT(e.target.value)} rows={8} className="w-full font-mono text-xs" />
        </Field>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">JSON Output</span>
            <div className="flex items-center gap-1.5">
              <CopyButton text={out} />
              <GhostButton
                disabled={!out}
                onClick={() => downloadText(out, "data.json", "application/json")}
                className="!min-h-0 !px-2.5 !py-1.5 !text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                .json
              </GhostButton>
            </div>
          </div>
          <textarea readOnly value={out} rows={8} className="w-full font-mono text-xs" aria-label="JSON output" />
        </div>
      </div>
      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}
      <PrimaryButton onClick={go}>
        <ArrowLeftRight className="h-4 w-4" />
        Convert to JSON
      </PrimaryButton>
    </ToolSurface>
  );
}

export function EpochTimeConverter() {
  const [v, setV] = useState(() => String(Math.floor(Date.now() / 1000)));
  const parsed = useMemo(() => {
    const n = Number(v.trim());
    if (!v.trim() || isNaN(n)) return null;
    const ms = Math.abs(n) > 1e11 ? n : n * 1000;
    const d = new Date(ms);
    if (isNaN(d.getTime())) return null;
    return { iso: d.toISOString(), local: d.toLocaleString() };
  }, [v]);

  return (
    <ToolSurface title="Unix Epoch Time Converter">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1">
          <Field label="Epoch Timestamp (seconds or ms)">
            <input value={v} onChange={(e) => setV(e.target.value)} className="w-full font-mono" />
          </Field>
        </div>
        <GhostButton onClick={() => setV(String(Math.floor(Date.now() / 1000)))}>Now</GhostButton>
      </div>
      {parsed ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 p-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase text-stone-500">ISO 8601 (UTC)</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-stone-950">{parsed.iso}</p>
            </div>
            <CopyButton text={parsed.iso} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 p-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase text-stone-500">Your Local Time</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-stone-950">{parsed.local}</p>
            </div>
            <CopyButton text={parsed.local} />
          </div>
        </div>
      ) : null}
    </ToolSurface>
  );
}

const IANA_ZONES = [
  { label: "UTC", tz: "UTC" },
  { label: "Dhaka (BST)", tz: "Asia/Dhaka" },
  { label: "New York (ET)", tz: "America/New_York" },
  { label: "Los Angeles (PT)", tz: "America/Los_Angeles" },
  { label: "London (UK)", tz: "Europe/London" },
  { label: "Paris (CET)", tz: "Europe/Paris" },
  { label: "Dubai (GST)", tz: "Asia/Dubai" },
  { label: "Tokyo (JST)", tz: "Asia/Tokyo" },
];

export function TimezoneConverter() {
  const [utc, setUtc] = useState(() => new Date().toISOString().slice(0, 16));

  const rows = useMemo(() => {
    const d = new Date(`${utc}Z`);
    if (isNaN(d.getTime())) return [];
    return IANA_ZONES.map((z) => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: z.tz,
        dateStyle: "medium",
        timeStyle: "short",
      }).format(d);
      return { ...z, formatted };
    });
  }, [utc]);

  return (
    <ToolSurface title="World Time Zone Converter (DST-Aware)">
      <Field label="Reference UTC Date & Time">
        <input type="datetime-local" value={utc} onChange={(e) => setUtc(e.target.value)} className="w-full" />
      </Field>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.tz} className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3">
            <div>
              <p className="text-xs font-bold text-stone-900">{r.label}</p>
              <p className="text-[11px] text-stone-500">{r.tz}</p>
            </div>
            <span className="font-mono text-xs font-semibold text-stone-900">{r.formatted}</span>
          </div>
        ))}
      </div>
    </ToolSurface>
  );
}

export function ReadingTimeCalculator() {
  const [t, setT] = useState("Paste your blog post, newsletter, or speech script here to estimate reading and speaking time accurately.");
  const [wpm, setWpm] = useState("220");
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  const readMin = words / (parseFloat(wpm) || 220);
  const speakMin = words / 130;

  return (
    <ToolSurface title="Reading & Speaking Time Estimator">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
          <p className="text-[11px] font-semibold uppercase text-blue-700">Reading Time</p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-950 tabular-nums">{readMin.toFixed(1)} min</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-[11px] font-semibold uppercase text-stone-500">Speaking Time</p>
          <p className="mt-1 font-display text-2xl font-bold text-stone-950 tabular-nums">{speakMin.toFixed(1)} min</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-[11px] font-semibold uppercase text-stone-500">Word Count</p>
          <p className="mt-1 font-display text-2xl font-bold text-stone-950 tabular-nums">{words}</p>
        </div>
      </div>
      <Field label="Reading Speed (words per minute)">
        <input type="number" value={wpm} onChange={(e) => setWpm(e.target.value)} className="w-40" />
      </Field>
      <textarea value={t} onChange={(e) => setT(e.target.value)} rows={6} className="w-full text-sm" />
    </ToolSurface>
  );
}

const ROMAN: [number, string][] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
  [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
  [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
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
    <ToolSurface title="Roman Numeral Converter">
      <Field label="Number (1 – 3999)">
        <input type="number" min={1} max={3999} value={n} onChange={(e) => setN(e.target.value)} className="w-full font-mono text-base" />
      </Field>
      <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/50 p-4">
        <p className="font-mono text-3xl font-bold tracking-wider text-blue-950">{roman || "Enter 1–3999"}</p>
        <CopyButton text={roman} />
      </div>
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
    if (isNaN(x) || x < 0 || x > 999999999) return "Enter an integer between 0 and 999,999,999";
    if (x === 0) return "Zero";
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
    return s.charAt(0).toUpperCase() + s.slice(1);
  }, [n]);

  return (
    <ToolSurface title="Number to English Words">
      <Field label="Integer (up to 999,999,999)">
        <input value={n} onChange={(e) => setN(e.target.value)} className="w-full font-mono text-base" />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <p className="text-base font-semibold text-stone-900">{words}</p>
        <CopyButton text={words} />
      </div>
    </ToolSurface>
  );
}
