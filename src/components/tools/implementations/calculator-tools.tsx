"use client";

import { useMemo, useState } from "react";
import { Field, ToolSurface } from "../ui-shell";

export function BmiCalculator() {
  const [h, setH] = useState("175");
  const [w, setW] = useState("72");
  const [imperial, setImperial] = useState(false);
  const bmi = useMemo(() => {
    let heightM = parseFloat(h) / 100;
    let kg = parseFloat(w);
    if (imperial) {
      heightM = parseFloat(h) * 0.0254;
      kg = parseFloat(w) * 0.453592;
    }
    if (!heightM || !kg) return null;
    const v = kg / (heightM * heightM);
    return v;
  }, [h, w, imperial]);
  return (
    <ToolSurface title="BMI">
      <label className="text-sm"><input type="checkbox" checked={imperial} onChange={(e) => setImperial(e.target.checked)} /> Imperial (in / lb)</label>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <Field label={imperial ? "Height (in)" : "Height (cm)"}><input value={h} onChange={(e) => setH(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label={imperial ? "Weight (lb)" : "Weight (kg)"}><input value={w} onChange={(e) => setW(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {bmi ? <p className="mt-3 text-xl font-semibold text-violet-700">BMI: {bmi.toFixed(1)}</p> : null}
    </ToolSurface>
  );
}

function amortization(principal: number, annual: number, months: number) {
  const r = annual / 1200;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

export function LoanCalculator() {
  const [p, setP] = useState("25000");
  const [apr, setApr] = useState("7.5");
  const [y, setY] = useState("5");
  const out = useMemo(() => {
    const principal = parseFloat(p);
    const rate = parseFloat(apr);
    const months = Math.round(parseFloat(y) * 12);
    if (!principal || !months) return null;
    const pay = amortization(principal, rate, months);
    const total = pay * months;
    return { pay, total, interest: total - principal };
  }, [p, apr, y]);
  return (
    <ToolSurface title="Loan payment">
      <div className="grid gap-2 sm:grid-cols-3">
        <Field label="Principal"><input value={p} onChange={(e) => setP(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="APR %"><input value={apr} onChange={(e) => setApr(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Years"><input value={y} onChange={(e) => setY(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {out ? (
        <ul className="mt-3 text-sm">
          <li>Monthly: <strong>${out.pay.toFixed(2)}</strong></li>
          <li>Total interest: <strong>${out.interest.toFixed(2)}</strong></li>
        </ul>
      ) : null}
    </ToolSurface>
  );
}

export const MortgageCalculator = LoanCalculator;

export function TipCalculator() {
  const [bill, setBill] = useState("85");
  const [tip, setTip] = useState("18");
  const [people, setPeople] = useState("4");
  const out = useMemo(() => {
    const b = parseFloat(bill);
    const t = parseFloat(tip) / 100;
    const n = Math.max(1, parseInt(people, 10) || 1);
    if (!b) return null;
    const totalTip = b * t;
    return { total: b + totalTip, each: (b + totalTip) / n, tip: totalTip };
  }, [bill, tip, people]);
  return (
    <ToolSurface title="Tip">
      <div className="grid gap-2 sm:grid-cols-3">
        <Field label="Bill"><input value={bill} onChange={(e) => setBill(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Tip %"><input value={tip} onChange={(e) => setTip(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="People"><input value={people} onChange={(e) => setPeople(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {out ? <p className="mt-3 text-sm">Total <strong>${out.total.toFixed(2)}</strong> — per person <strong>${out.each.toFixed(2)}</strong></p> : null}
    </ToolSurface>
  );
}

export function PercentageCalculator() {
  const [a, setA] = useState("50");
  const [b, setB] = useState("200");
  const out = useMemo(() => {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (!y) return null;
    return { p: (x / y) * 100, of: (x / 100) * y };
  }, [a, b]);
  return (
    <ToolSurface title="Percent helper">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Part"><input value={a} onChange={(e) => setA(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Whole"><input value={b} onChange={(e) => setB(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {out ? <p className="mt-3 text-sm">{a} is <strong>{out.p.toFixed(2)}%</strong> of {b}. And {a}% of {b} is <strong>{out.of.toFixed(2)}</strong>.</p> : null}
    </ToolSurface>
  );
}

export function AgeCalculator() {
  const [d1, setD1] = useState("1998-05-20");
  const [d2, setD2] = useState(new Date().toISOString().slice(0, 10));
  const txt = useMemo(() => {
    const a = new Date(d1);
    const b = new Date(d2);
    if (isNaN(a.getTime()) || isNaN(b.getTime())) return "";
    let years = b.getFullYear() - a.getFullYear();
    let m = b.getMonth() - a.getMonth();
    const d = b.getDate() - a.getDate();
    if (d < 0) m--;
    if (m < 0) years--;
    return `${years} years (approximate calendar diff)`;
  }, [d1, d2]);
  return (
    <ToolSurface title="Age / span">
      <Field label="Birth date"><input type="date" value={d1} onChange={(e) => setD1(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="To date"><input type="date" value={d2} onChange={(e) => setD2(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 font-medium">{txt}</p>
    </ToolSurface>
  );
}

export function GpaCalculator() {
  const [rows, setRows] = useState("3,A\n4,B+\n2,A-");
  const gpa = useMemo(() => {
    const map: Record<string, number> = { A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, D: 1, F: 0 };
    let cred = 0;
    let pts = 0;
    rows.split("\n").forEach((line) => {
      const [c, g] = line.split(",").map((x) => x?.trim() ?? "");
      const credit = parseFloat(c);
      const grade = map[g?.toUpperCase() ?? ""];
      if (credit > 0 && grade != null) {
        cred += credit;
        pts += credit * grade;
      }
    });
    return cred ? (pts / cred).toFixed(2) : "";
  }, [rows]);
  return (
    <ToolSurface title="GPA (4.0 scale)">
      <p className="mb-2 text-xs text-slate-500">Lines: credits,grade — A,A-,B+,…</p>
      <textarea value={rows} onChange={(e) => setRows(e.target.value)} rows={5} className="w-full rounded border font-mono text-sm" />
      <p className="mt-3 text-xl font-bold text-violet-700">{gpa ? `GPA: ${gpa}` : "Enter rows"}</p>
    </ToolSurface>
  );
}

export function CompoundInterestCalculator() {
  const [p, setP] = useState("5000");
  const [r, setR] = useState("5");
  const [t, setT] = useState("10");
  const [n, setN] = useState("12");
  const out = useMemo(() => {
    const pr = parseFloat(p);
    const rate = parseFloat(r) / 100;
    const years = parseFloat(t);
    const comp = parseFloat(n) || 12;
    if (!pr || years <= 0) return null;
    const fv = pr * Math.pow(1 + rate / comp, comp * years);
    return { fv, gain: fv - pr };
  }, [p, r, t, n]);
  return (
    <ToolSurface title="Compound growth">
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Principal"><input value={p} onChange={(e) => setP(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Annual %"><input value={r} onChange={(e) => setR(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Years"><input value={t} onChange={(e) => setT(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Compounds / yr"><input value={n} onChange={(e) => setN(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {out ? <p className="mt-3 text-sm">Future value <strong>${out.fv.toFixed(2)}</strong> (+${out.gain.toFixed(2)})</p> : null}
    </ToolSurface>
  );
}

export function PayrollTaxEstimator() {
  const [gross, setGross] = useState("6000");
  const [rate, setRate] = useState("22");
  const net = useMemo(() => {
    const g = parseFloat(gross);
    const r = parseFloat(rate) / 100;
    return g * (1 - r);
  }, [gross, rate]);
  return (
    <ToolSurface title="Flat withholding model">
      <Field label="Gross pay"><input value={gross} onChange={(e) => setGross(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Combined flat %"><input value={rate} onChange={(e) => setRate(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 text-lg font-semibold">Est. net: ${net.toFixed(2)}</p>
      <p className="text-xs text-slate-500">Illustration only—not tax advice.</p>
    </ToolSurface>
  );
}

export function DiscountCalculator() {
  const [price, setPrice] = useState("99");
  const [off, setOff] = useState("15");
  const out = useMemo(() => {
    const p = parseFloat(price);
    const d = parseFloat(off) / 100;
    return p * (1 - d);
  }, [price, off]);
  return (
    <ToolSurface title="Sale price">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Price"><input value={price} onChange={(e) => setPrice(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Off %"><input value={off} onChange={(e) => setOff(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <p className="mt-3 text-xl font-bold">${out.toFixed(2)}</p>
    </ToolSurface>
  );
}

export function SalesTaxCalculator() {
  const [amt, setAmt] = useState("45");
  const [tax, setTax] = useState("8.875");
  const out = useMemo(() => {
    const a = parseFloat(amt);
    const t = parseFloat(tax) / 100;
    return { with: a * (1 + t), only: a * t };
  }, [amt, tax]);
  return (
    <ToolSurface title="Sales tax">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Amount"><input value={amt} onChange={(e) => setAmt(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Tax %"><input value={tax} onChange={(e) => setTax(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <p className="mt-3 text-sm">Tax: ${out.only.toFixed(2)} — Total: ${out.with.toFixed(2)}</p>
    </ToolSurface>
  );
}

export function FuelCostCalculator() {
  const [miles, setMiles] = useState("300");
  const [mpg, setMpg] = useState("32");
  const [ppg, setPpg] = useState("3.6");
  const cost = useMemo(() => {
    const mi = parseFloat(miles);
    const m = parseFloat(mpg);
    const p = parseFloat(ppg);
    if (!m) return 0;
    return (mi / m) * p;
  }, [miles, mpg, ppg]);
  return (
    <ToolSurface title="Trip fuel">
      <div className="grid grid-cols-3 gap-2">
        <Field label="Miles"><input value={miles} onChange={(e) => setMiles(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="MPG"><input value={mpg} onChange={(e) => setMpg(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="$/gal"><input value={ppg} onChange={(e) => setPpg(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <p className="mt-3 font-semibold">${cost.toFixed(2)}</p>
    </ToolSurface>
  );
}

export function GradeCalculator() {
  const [cur, setCur] = useState("82");
  const [finalW, setFinalW] = useState("40");
  const [want, setWant] = useState("90");
  const need = useMemo(() => {
    const c = parseFloat(cur) / 100;
    const w = parseFloat(finalW) / 100;
    const g = parseFloat(want) / 100;
    if (w >= 1 || w <= 0) return null;
    return (g - c * (1 - w)) / w;
  }, [cur, finalW, want]);
  return (
    <ToolSurface title="Final exam needed">
      <div className="grid grid-cols-3 gap-2">
        <Field label="Current %"><input value={cur} onChange={(e) => setCur(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Final weight %"><input value={finalW} onChange={(e) => setFinalW(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Goal %"><input value={want} onChange={(e) => setWant(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {need != null && need <= 1 && need >= 0 ? (
        <p className="mt-3 text-sm">Need <strong>{(need * 100).toFixed(1)}%</strong> on final.</p>
      ) : (
        <p className="mt-3 text-sm text-amber-700">{need != null && need > 1 ? "Goal may be unrealistic—adjust weights." : "Check inputs."}</p>
      )}
    </ToolSurface>
  );
}

export function OvulationEstimator() {
  const [last, setLast] = useState(new Date().toISOString().slice(0, 10));
  const [cycle, setCycle] = useState("28");
  const win = useMemo(() => {
    const d = new Date(last);
    const c = parseInt(cycle, 10) || 28;
    if (isNaN(d.getTime())) return "";
    const ov = new Date(d);
    ov.setDate(ov.getDate() + (c - 14));
    return `Approx. fertile focus around ${ov.toDateString()} (educational only)`;
  }, [last, cycle]);
  return (
    <ToolSurface title="Cycle window (estimate)">
      <Field label="Last period start"><input type="date" value={last} onChange={(e) => setLast(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Cycle days"><input value={cycle} onChange={(e) => setCycle(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 text-sm">{win}</p>
    </ToolSurface>
  );
}

export function CalorieEstimator() {
  const [sex, setSex] = useState<"m" | "f">("m");
  const [age, setAge] = useState("30");
  const [cm, setCm] = useState("178");
  const [kg, setKg] = useState("78");
  const tdee = useMemo(() => {
    const a = parseFloat(age);
    const h = parseFloat(cm);
    const w = parseFloat(kg);
    if (!a || !h || !w) return 0;
    const base = sex === "m" ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
    return base * 1.4;
  }, [sex, age, cm, kg]);
  return (
    <ToolSurface title="TDEE (activity ×1.4)">
      <select value={sex} onChange={(e) => setSex(e.target.value as "m" | "f")} className="w-full rounded border px-2 py-2 text-sm">
        <option value="m">Male</option>
        <option value="f">Female</option>
      </select>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Field label="Age"><input value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Height cm"><input value={cm} onChange={(e) => setCm(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Weight kg"><input value={kg} onChange={(e) => setKg(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <p className="mt-3 text-lg font-bold">~{tdee.toFixed(0)} kcal / day</p>
      <p className="text-xs text-slate-500">Mifflin-St Jeor ×1.4 illustrative multiplier.</p>
    </ToolSurface>
  );
}
