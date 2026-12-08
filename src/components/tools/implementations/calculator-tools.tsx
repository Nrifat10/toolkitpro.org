"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CopyButton, Field, GhostButton, ToolSurface } from "../ui-shell";

const fmtMoney = (n: number) =>
  Number.isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 })
    : "$0.00";

function StatTile({
  label,
  value,
  sub,
  highlight = false,
}: {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight ? "border-blue-200 bg-blue-50/60" : "border-stone-200 bg-stone-50/80"
      }`}
    >
      <p className={`text-[11px] font-semibold uppercase tracking-wider ${highlight ? "text-blue-700" : "text-stone-500"}`}>
        {label}
      </p>
      <p className={`mt-1 font-display text-2xl font-extrabold tracking-tight tabular-nums ${highlight ? "text-blue-950" : "text-stone-950"}`}>
        {value}
      </p>
      {sub ? <p className="mt-0.5 text-xs text-stone-500">{sub}</p> : null}
    </div>
  );
}

export function BmiCalculator() {
  const [h, setH] = useState("175");
  const [w, setW] = useState("72");
  const [imperial, setImperial] = useState(false);

  const res = useMemo(() => {
    const heightM = imperial ? parseFloat(h) * 0.0254 : parseFloat(h) / 100;
    const kg = imperial ? parseFloat(w) * 0.453592 : parseFloat(w);
    if (!heightM || !kg || heightM <= 0 || kg <= 0) return null;
    const bmi = kg / (heightM * heightM);
    const category =
      bmi < 18.5
        ? { label: "Underweight", color: "text-blue-700 bg-blue-50 border-blue-200" }
        : bmi < 25
        ? { label: "Healthy Weight", color: "text-emerald-700 bg-emerald-50 border-emerald-200" }
        : bmi < 30
        ? { label: "Overweight", color: "text-amber-700 bg-amber-50 border-amber-200" }
        : { label: "Obese", color: "text-red-700 bg-red-50 border-red-200" };
    const minHealthyKg = 18.5 * heightM * heightM;
    const maxHealthyKg = 24.9 * heightM * heightM;
    const range = imperial
      ? `${(minHealthyKg * 2.20462).toFixed(0)} – ${(maxHealthyKg * 2.20462).toFixed(0)} lb`
      : `${minHealthyKg.toFixed(1)} – ${maxHealthyKg.toFixed(1)} kg`;
    const markerPct = Math.min(100, Math.max(0, ((bmi - 12) / (40 - 12)) * 100));
    return { bmi, category, range, markerPct };
  }, [h, w, imperial]);

  return (
    <ToolSurface title="BMI Calculator">
      <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
        <button
          type="button"
          onClick={() => {
            if (imperial) {
              setImperial(false);
              setH("175");
              setW("72");
            }
          }}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
            !imperial ? "bg-stone-900 text-white" : "text-stone-600 hover:text-stone-900"
          }`}
        >
          Metric (cm / kg)
        </button>
        <button
          type="button"
          onClick={() => {
            if (!imperial) {
              setImperial(true);
              setH("69");
              setW("158");
            }
          }}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
            imperial ? "bg-stone-900 text-white" : "text-stone-600 hover:text-stone-900"
          }`}
        >
          Imperial (in / lb)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={imperial ? "Height (inches)" : "Height (cm)"}>
          <input type="number" value={h} onChange={(e) => setH(e.target.value)} className="w-full" />
        </Field>
        <Field label={imperial ? "Weight (lbs)" : "Weight (kg)"}>
          <input type="number" value={w} onChange={(e) => setW(e.target.value)} className="w-full" />
        </Field>
      </div>

      {res ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <StatTile label="Your BMI" value={res.bmi.toFixed(1)} highlight />
            <div className="flex flex-col justify-center rounded-xl border border-stone-200 bg-stone-50/80 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Category</p>
              <span className={`mt-2 inline-flex w-fit rounded-lg border px-2.5 py-1 text-xs font-bold ${res.category.color}`}>
                {res.category.label}
              </span>
            </div>
            <StatTile label="Healthy Range" value={res.range} sub="BMI 18.5 – 24.9" />
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-4">
            <div className="relative h-3 w-full overflow-hidden rounded-full flex">
              <div className="h-full w-[23%] bg-blue-400" />
              <div className="h-full w-[23%] bg-emerald-500" />
              <div className="h-full w-[18%] bg-amber-400" />
              <div className="h-full flex-1 bg-red-500" />
            </div>
            <div className="relative mt-1 h-4">
              <div
                className="absolute -top-4 h-5 w-1.5 -translate-x-1/2 rounded-full bg-stone-950 ring-2 ring-white"
                style={{ left: `${res.markerPct}%` }}
              />
              <div className="flex justify-between pt-1 text-[10px] font-medium text-stone-500">
                <span>Underweight (&lt;18.5)</span>
                <span>Healthy (18.5–24.9)</span>
                <span>Overweight (25–29.9)</span>
                <span>Obese (30+)</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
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
    const rate = parseFloat(apr) || 0;
    const months = Math.round((parseFloat(y) || 0) * 12);
    if (!principal || !months || principal <= 0 || months <= 0) return null;
    const pay = amortization(principal, rate, months);
    const total = pay * months;
    const interest = total - principal;
    const principalPct = Math.round((principal / total) * 100);
    return { pay, total, interest, months, principalPct };
  }, [p, apr, y]);

  return (
    <ToolSurface title="Loan Payment Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Loan Amount ($)">
          <input type="number" value={p} onChange={(e) => setP(e.target.value)} className="w-full" />
        </Field>
        <Field label="Annual Interest Rate (%)">
          <input type="number" step="0.1" value={apr} onChange={(e) => setApr(e.target.value)} className="w-full" />
        </Field>
        <Field label="Term (Years)">
          <input type="number" value={y} onChange={(e) => setY(e.target.value)} className="w-full" />
        </Field>
      </div>

      {out ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <StatTile label="Monthly Payment" value={fmtMoney(out.pay)} sub={`${out.months} payments`} highlight />
            <StatTile label="Total Interest" value={fmtMoney(out.interest)} sub={`${100 - out.principalPct}% of total`} />
            <StatTile label="Total Repayment" value={fmtMoney(out.total)} sub="Principal + interest" />
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-4">
            <div className="mb-2 flex justify-between text-xs font-semibold">
              <span className="text-stone-800">Principal ({out.principalPct}%)</span>
              <span className="text-blue-700">Interest ({100 - out.principalPct}%)</span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-stone-200">
              <div className="bg-stone-900" style={{ width: `${out.principalPct}%` }} />
              <div className="flex-1 bg-blue-500" />
            </div>
          </div>
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function MortgageCalculator() {
  const [price, setPrice] = useState("420000");
  const [down, setDown] = useState("84000");
  const [apr, setApr] = useState("6.5");
  const [years, setYears] = useState("30");

  const out = useMemo(() => {
    const home = parseFloat(price) || 0;
    const dp = parseFloat(down) || 0;
    const principal = Math.max(0, home - dp);
    const months = Math.round((parseFloat(years) || 0) * 12);
    if (!principal || !months) return null;
    const pay = amortization(principal, parseFloat(apr) || 0, months);
    const total = pay * months;
    const interest = total - principal;
    const dpPct = home ? Math.round((dp / home) * 100) : 0;
    return { principal, pay, total, interest, dpPct };
  }, [price, down, apr, years]);

  return (
    <ToolSurface title="Mortgage Calculator">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Home Price ($)">
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full" />
        </Field>
        <Field label="Down Payment ($)">
          <input type="number" value={down} onChange={(e) => setDown(e.target.value)} className="w-full" />
        </Field>
        <Field label="Interest Rate (%)">
          <input type="number" step="0.1" value={apr} onChange={(e) => setApr(e.target.value)} className="w-full" />
        </Field>
        <Field label="Loan Term (Years)">
          <select value={years} onChange={(e) => setYears(e.target.value)} className="w-full">
            <option value="15">15 years</option>
            <option value="20">20 years</option>
            <option value="30">30 years</option>
          </select>
        </Field>
      </div>

      {out ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatTile label="Monthly P&I" value={fmtMoney(out.pay)} sub={`Down payment ${out.dpPct}%`} highlight />
          <StatTile label="Loan Principal" value={fmtMoney(out.principal)} />
          <StatTile label="Total Interest" value={fmtMoney(out.interest)} sub={`Total paid ${fmtMoney(out.total)}`} />
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function TipCalculator() {
  const [bill, setBill] = useState("85");
  const [tip, setTip] = useState("18");
  const [people, setPeople] = useState("4");

  const out = useMemo(() => {
    const b = parseFloat(bill);
    const t = (parseFloat(tip) || 0) / 100;
    const n = Math.max(1, parseInt(people, 10) || 1);
    if (!b || b < 0) return null;
    const totalTip = b * t;
    const total = b + totalTip;
    return { total, each: total / n, tip: totalTip, tipEach: totalTip / n };
  }, [bill, tip, people]);

  return (
    <ToolSurface title="Tip & Bill Split Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Bill Subtotal ($)">
          <input type="number" value={bill} onChange={(e) => setBill(e.target.value)} className="w-full" />
        </Field>
        <Field label="Tip (%)">
          <input type="number" value={tip} onChange={(e) => setTip(e.target.value)} className="w-full" />
        </Field>
        <Field label="Split Between">
          <input type="number" min={1} value={people} onChange={(e) => setPeople(e.target.value)} className="w-full" />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-stone-500">Quick tip:</span>
        {["10", "15", "18", "20", "25"].map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => setTip(pct)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tip === pct
                ? "bg-stone-900 text-white"
                : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
            }`}
          >
            {pct}%
          </button>
        ))}
      </div>

      {out ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatTile label="Per Person" value={fmtMoney(out.each)} sub={`Tip ${fmtMoney(out.tipEach)} each`} highlight />
          <StatTile label="Total Tip" value={fmtMoney(out.tip)} />
          <StatTile label="Grand Total" value={fmtMoney(out.total)} />
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function PercentageCalculator() {
  const [a, setA] = useState("50");
  const [b, setB] = useState("200");

  const out = useMemo(() => {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (isNaN(x) || isNaN(y) || y === 0) return null;
    const change = x !== 0 ? ((y - x) / Math.abs(x)) * 100 : 0;
    return { isPctOf: (x / y) * 100, pctOf: (x / 100) * y, change };
  }, [a, b]);

  return (
    <ToolSurface title="Percentage Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Value A">
          <input type="number" value={a} onChange={(e) => setA(e.target.value)} className="w-full" />
        </Field>
        <Field label="Value B">
          <input type="number" value={b} onChange={(e) => setB(e.target.value)} className="w-full" />
        </Field>
      </div>
      {out ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatTile label={`${a} is what % of ${b}?`} value={`${out.isPctOf.toFixed(2)}%`} highlight />
          <StatTile label={`What is ${a}% of ${b}?`} value={out.pctOf.toFixed(2)} />
          <StatTile label={`% change (${a} → ${b})`} value={`${out.change >= 0 ? "+" : ""}${out.change.toFixed(2)}%`} />
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function AgeCalculator() {
  const [d1, setD1] = useState("1998-05-20");
  const [d2, setD2] = useState(() => new Date().toISOString().slice(0, 10));

  const res = useMemo(() => {
    const birth = new Date(`${d1}T00:00:00`);
    const target = new Date(`${d2}T00:00:00`);
    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || target < birth) return null;
    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const totalDays = Math.floor((target.getTime() - birth.getTime()) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < target) nextBday.setFullYear(target.getFullYear() + 1);
    const daysUntil = Math.ceil((nextBday.getTime() - target.getTime()) / 86400000);
    return { years, months, days, totalDays, totalWeeks, daysUntil };
  }, [d1, d2]);

  return (
    <ToolSurface title="Exact Age Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date of Birth">
          <input type="date" value={d1} onChange={(e) => setD1(e.target.value)} className="w-full" />
        </Field>
        <Field label="Calculate Age On">
          <input type="date" value={d2} onChange={(e) => setD2(e.target.value)} className="w-full" />
        </Field>
      </div>
      {res ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatTile
            label="Exact Age"
            value={`${res.years}y ${res.months}m ${res.days}d`}
            highlight
          />
          <StatTile label="Total Days" value={res.totalDays.toLocaleString()} sub={`${res.totalWeeks.toLocaleString()} weeks`} />
          <StatTile label="Next Birthday" value={`${res.daysUntil} days`} />
        </div>
      ) : (
        <p className="text-xs text-amber-700">Ensure birth date is earlier than the target date.</p>
      )}
    </ToolSurface>
  );
}

const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  F: 0.0,
};

export function GpaCalculator() {
  const [courses, setCourses] = useState([
    { name: "Algorithms", credits: 3, grade: "A" },
    { name: "Calculus II", credits: 4, grade: "B+" },
    { name: "Technical Writing", credits: 3, grade: "A-" },
  ]);

  const stats = useMemo(() => {
    let totalCredits = 0;
    let totalPoints = 0;
    for (const c of courses) {
      const pts = GRADE_POINTS[c.grade] ?? 0;
      if (c.credits > 0) {
        totalCredits += c.credits;
        totalPoints += c.credits * pts;
      }
    }
    return {
      gpa: totalCredits ? totalPoints / totalCredits : 0,
      totalCredits,
    };
  }, [courses]);

  const update = (idx: number, patch: Partial<(typeof courses)[number]>) => {
    setCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  };

  return (
    <ToolSurface title="Weighted GPA Calculator (4.0 Scale)">
      <div className="grid gap-3 sm:grid-cols-2">
        <StatTile label="Cumulative GPA" value={stats.gpa.toFixed(2)} sub="Out of 4.00" highlight />
        <StatTile label="Total Credits" value={String(stats.totalCredits)} sub={`${courses.length} courses`} />
      </div>

      <div className="space-y-2.5">
        {courses.map((c, i) => (
          <div key={i} className="grid grid-cols-12 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50/70 p-2.5">
            <input
              value={c.name}
              onChange={(e) => update(i, { name: e.target.value })}
              placeholder="Course name"
              className="col-span-6 text-sm"
            />
            <input
              type="number"
              min={0.5}
              max={10}
              step={0.5}
              value={c.credits}
              onChange={(e) => update(i, { credits: parseFloat(e.target.value) || 0 })}
              className="col-span-2 text-sm"
              aria-label="Credits"
            />
            <select
              value={c.grade}
              onChange={(e) => update(i, { grade: e.target.value })}
              className="col-span-3 text-sm"
              aria-label="Grade"
            >
              {Object.keys(GRADE_POINTS).map((g) => (
                <option key={g} value={g}>
                  {g} ({GRADE_POINTS[g].toFixed(1)})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setCourses((prev) => prev.filter((_, idx) => idx !== i))}
              aria-label="Remove course"
              className="col-span-1 flex justify-center rounded-lg p-1.5 text-stone-400 hover:bg-stone-200/70 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <GhostButton
        onClick={() => setCourses((prev) => [...prev, { name: `Course ${prev.length + 1}`, credits: 3, grade: "A" }])}
      >
        <Plus className="h-4 w-4" />
        Add Course
      </GhostButton>
    </ToolSurface>
  );
}

export function CompoundInterestCalculator() {
  const [p, setP] = useState("10000");
  const [monthly, setMonthly] = useState("250");
  const [r, setR] = useState("7");
  const [t, setT] = useState("10");

  const out = useMemo(() => {
    const principal = parseFloat(p) || 0;
    const pmt = parseFloat(monthly) || 0;
    const annual = (parseFloat(r) || 0) / 100;
    const years = parseFloat(t) || 0;
    if (years <= 0) return null;
    const n = 12;
    const ratePerPeriod = annual / n;
    const periods = years * n;
    const fvPrincipal = principal * Math.pow(1 + ratePerPeriod, periods);
    const fvSeries =
      ratePerPeriod > 0
        ? pmt * ((Math.pow(1 + ratePerPeriod, periods) - 1) / ratePerPeriod)
        : pmt * periods;
    const fv = fvPrincipal + fvSeries;
    const contributed = principal + pmt * periods;
    const gain = fv - contributed;
    const contribPct = fv > 0 ? Math.round((contributed / fv) * 100) : 100;
    return { fv, contributed, gain, contribPct };
  }, [p, monthly, r, t]);

  return (
    <ToolSurface title="Compound Interest & Savings Calculator">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Starting Amount ($)"><input type="number" value={p} onChange={(e) => setP(e.target.value)} className="w-full" /></Field>
        <Field label="Monthly Deposit ($)"><input type="number" value={monthly} onChange={(e) => setMonthly(e.target.value)} className="w-full" /></Field>
        <Field label="Annual Return (%)"><input type="number" step="0.1" value={r} onChange={(e) => setR(e.target.value)} className="w-full" /></Field>
        <Field label="Years"><input type="number" value={t} onChange={(e) => setT(e.target.value)} className="w-full" /></Field>
      </div>

      {out ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <StatTile label="Future Value" value={fmtMoney(out.fv)} highlight />
            <StatTile label="Total Contributed" value={fmtMoney(out.contributed)} />
            <StatTile label="Interest Earned" value={`+${fmtMoney(out.gain)}`} sub={`${100 - out.contribPct}% growth`} />
          </div>
          <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-4">
            <div className="mb-2 flex justify-between text-xs font-semibold">
              <span className="text-stone-700">Contributions ({out.contribPct}%)</span>
              <span className="text-emerald-700">Compound Interest ({100 - out.contribPct}%)</span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-stone-200">
              <div className="bg-stone-900" style={{ width: `${out.contribPct}%` }} />
              <div className="flex-1 bg-emerald-500" />
            </div>
          </div>
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function PayrollTaxEstimator() {
  const [gross, setGross] = useState("6000");
  const [rate, setRate] = useState("22");
  const g = parseFloat(gross) || 0;
  const r = (parseFloat(rate) || 0) / 100;
  const tax = g * r;
  const net = g - tax;
  return (
    <ToolSurface title="Payroll Withholding Estimator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Gross Pay ($)"><input type="number" value={gross} onChange={(e) => setGross(e.target.value)} className="w-full" /></Field>
        <Field label="Effective Tax & Withholding (%)"><input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Estimated Take-Home" value={fmtMoney(net)} highlight />
        <StatTile label="Estimated Tax" value={fmtMoney(tax)} />
        <StatTile label="Annualized Net" value={fmtMoney(net * 12)} sub="If monthly pay" />
      </div>
    </ToolSurface>
  );
}

export function DiscountCalculator() {
  const [price, setPrice] = useState("129");
  const [off, setOff] = useState("25");
  const p = parseFloat(price) || 0;
  const d = (parseFloat(off) || 0) / 100;
  const saved = p * d;
  const finalPrice = p - saved;
  return (
    <ToolSurface title="Discount & Sale Price Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Original Price ($)"><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full" /></Field>
        <Field label="Discount (%)"><input type="number" value={off} onChange={(e) => setOff(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="flex flex-wrap gap-2">
        {["10", "15", "20", "25", "30", "50"].map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => setOff(pct)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              off === pct ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
            }`}
          >
            {pct}% off
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <StatTile label="Final Sale Price" value={fmtMoney(finalPrice)} highlight />
        <StatTile label="You Save" value={fmtMoney(saved)} />
      </div>
    </ToolSurface>
  );
}

export function SalesTaxCalculator() {
  const [amt, setAmt] = useState("100");
  const [tax, setTax] = useState("8.875");
  const a = parseFloat(amt) || 0;
  const t = (parseFloat(tax) || 0) / 100;
  const taxAmt = a * t;
  const total = a + taxAmt;
  return (
    <ToolSurface title="Sales Tax / VAT Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Pre-Tax Amount ($)"><input type="number" value={amt} onChange={(e) => setAmt(e.target.value)} className="w-full" /></Field>
        <Field label="Tax Rate (%)"><input type="number" step="0.1" value={tax} onChange={(e) => setTax(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <StatTile label="Total with Tax" value={fmtMoney(total)} highlight />
        <StatTile label="Tax Amount" value={fmtMoney(taxAmt)} />
      </div>
    </ToolSurface>
  );
}

export function FuelCostCalculator() {
  const [miles, setMiles] = useState("320");
  const [mpg, setMpg] = useState("30");
  const [ppg, setPpg] = useState("3.65");
  const mi = parseFloat(miles) || 0;
  const m = parseFloat(mpg) || 1;
  const p = parseFloat(ppg) || 0;
  const gallons = mi / m;
  const cost = gallons * p;
  return (
    <ToolSurface title="Trip Fuel Cost Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Trip Distance (miles)"><input type="number" value={miles} onChange={(e) => setMiles(e.target.value)} className="w-full" /></Field>
        <Field label="Fuel Efficiency (MPG)"><input type="number" value={mpg} onChange={(e) => setMpg(e.target.value)} className="w-full" /></Field>
        <Field label="Fuel Price ($/gal)"><input type="number" step="0.05" value={ppg} onChange={(e) => setPpg(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Total Fuel Cost" value={fmtMoney(cost)} highlight />
        <StatTile label="Fuel Needed" value={`${gallons.toFixed(1)} gal`} />
        <StatTile label="Cost per Mile" value={mi ? fmtMoney(cost / mi) : "$0.00"} />
      </div>
    </ToolSurface>
  );
}

export function GradeCalculator() {
  const [cur, setCur] = useState("84");
  const [finalW, setFinalW] = useState("30");
  const [want, setWant] = useState("90");
  const need = useMemo(() => {
    const c = parseFloat(cur) / 100;
    const w = parseFloat(finalW) / 100;
    const g = parseFloat(want) / 100;
    if (!w || w >= 1 || w <= 0) return null;
    return ((g - c * (1 - w)) / w) * 100;
  }, [cur, finalW, want]);

  return (
    <ToolSurface title="Final Exam Grade Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Current Grade (%)"><input type="number" value={cur} onChange={(e) => setCur(e.target.value)} className="w-full" /></Field>
        <Field label="Final Exam Weight (%)"><input type="number" value={finalW} onChange={(e) => setFinalW(e.target.value)} className="w-full" /></Field>
        <Field label="Target Overall (%)"><input type="number" value={want} onChange={(e) => setWant(e.target.value)} className="w-full" /></Field>
      </div>
      {need != null ? (
        <StatTile
          label="Required Final Exam Score"
          value={`${need.toFixed(1)}%`}
          sub={need > 100 ? "Exceeds 100% — extra credit needed or adjust target" : need <= 0 ? "Target already secured!" : "Achievable on standard 100% scale"}
          highlight
        />
      ) : null}
    </ToolSurface>
  );
}

export function OvulationEstimator() {
  const [last, setLast] = useState(() => new Date().toISOString().slice(0, 10));
  const [cycle, setCycle] = useState("28");
  const res = useMemo(() => {
    const d = new Date(`${last}T00:00:00`);
    const c = Math.max(21, Math.min(40, parseInt(cycle, 10) || 28));
    if (isNaN(d.getTime())) return null;
    const ov = new Date(d);
    ov.setDate(ov.getDate() + (c - 14));
    const start = new Date(ov);
    start.setDate(start.getDate() - 4);
    const next = new Date(d);
    next.setDate(next.getDate() + c);
    const fmt = (dt: Date) => dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    return { ov: fmt(ov), window: `${fmt(start)} – ${fmt(ov)}`, next: fmt(next) };
  }, [last, cycle]);

  return (
    <ToolSurface title="Cycle & Fertile Window Estimator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First Day of Last Period"><input type="date" value={last} onChange={(e) => setLast(e.target.value)} className="w-full" /></Field>
        <Field label="Average Cycle Length (days)"><input type="number" min={21} max={40} value={cycle} onChange={(e) => setCycle(e.target.value)} className="w-full" /></Field>
      </div>
      {res ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatTile label="Estimated Ovulation" value={res.ov} highlight />
          <StatTile label="Fertile Window" value={res.window} />
          <StatTile label="Next Expected Period" value={res.next} />
        </div>
      ) : null}
      <p className="text-xs text-stone-500">Educational estimate only—not intended as medical advice.</p>
    </ToolSurface>
  );
}

export function CalorieEstimator() {
  const [sex, setSex] = useState<"m" | "f">("m");
  const [age, setAge] = useState("28");
  const [cm, setCm] = useState("176");
  const [kg, setKg] = useState("74");
  const [activity, setActivity] = useState("1.55");

  const res = useMemo(() => {
    const a = parseFloat(age);
    const h = parseFloat(cm);
    const w = parseFloat(kg);
    const act = parseFloat(activity) || 1.55;
    if (!a || !h || !w) return null;
    const bmr = sex === "m" ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
    const maintain = Math.round(bmr * act);
    return { bmr: Math.round(bmr), maintain, lose: Math.max(1200, maintain - 500), gain: maintain + 350 };
  }, [sex, age, cm, kg, activity]);

  return (
    <ToolSurface title="Daily Calorie (TDEE) Estimator">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Field label="Sex">
          <select value={sex} onChange={(e) => setSex(e.target.value as "m" | "f")} className="w-full">
            <option value="m">Male</option>
            <option value="f">Female</option>
          </select>
        </Field>
        <Field label="Age"><input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full" /></Field>
        <Field label="Height (cm)"><input type="number" value={cm} onChange={(e) => setCm(e.target.value)} className="w-full" /></Field>
        <Field label="Weight (kg)"><input type="number" value={kg} onChange={(e) => setKg(e.target.value)} className="w-full" /></Field>
        <Field label="Activity Level">
          <select value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full">
            <option value="1.2">Sedentary</option>
            <option value="1.375">Light (1–3d/wk)</option>
            <option value="1.55">Moderate (3–5d/wk)</option>
            <option value="1.725">Active (6–7d/wk)</option>
          </select>
        </Field>
      </div>

      {res ? (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <StatTile label="Maintain Weight" value={`${res.maintain.toLocaleString()} kcal`} sub={`BMR ~${res.bmr} kcal/day`} highlight />
            <StatTile label="Mild Weight Loss" value={`${res.lose.toLocaleString()} kcal`} sub="~500 kcal deficit" />
            <StatTile label="Lean Surplus" value={`${res.gain.toLocaleString()} kcal`} sub="+350 kcal surplus" />
          </div>
          <div className="flex justify-end">
            <CopyButton text={`TDEE: ${res.maintain} kcal/day (BMR: ${res.bmr}, Loss: ${res.lose}, Gain: ${res.gain})`} label="Copy summary" />
          </div>
        </div>
      ) : null}
    </ToolSurface>
  );
}
