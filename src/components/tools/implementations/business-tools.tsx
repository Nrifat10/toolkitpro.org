"use client";

import { useMemo, useRef, useState } from "react";
import { Download, Plus, Printer, Trash2 } from "lucide-react";
import { Field, GhostButton, PrimaryButton, ToolSurface } from "../ui-shell";

type TemplateId = "modern-clean" | "corporate" | "minimal" | "classic";
type DocKind = "invoice" | "credit" | "po" | "quote";

interface Line {
  description: string;
  qty: number;
  rate: number;
}

const CURRENCIES = [
  { code: "USD", sym: "$" },
  { code: "EUR", sym: "€" },
  { code: "GBP", sym: "£" },
  { code: "BDT", sym: "৳" },
  { code: "INR", sym: "₹" },
] as const;

const templates: Record<TemplateId, { label: string; outer: string; head: string; accent: string }> = {
  "modern-clean": { label: "Modern", outer: "font-sans text-stone-800", head: "font-display text-2xl font-bold tracking-tight text-stone-950", accent: "border-blue-200 bg-blue-50/60" },
  corporate: { label: "Corporate", outer: "font-sans text-stone-900", head: "font-display text-xl font-extrabold uppercase tracking-[0.16em] text-stone-900", accent: "border-stone-300 bg-stone-100" },
  minimal: { label: "Minimal", outer: "font-sans text-stone-800", head: "font-display text-xl font-semibold text-black", accent: "border-stone-200 bg-white" },
  classic: { label: "Classic", outer: "font-serif text-stone-900", head: "text-2xl font-bold", accent: "border-amber-800/30 bg-amber-50/40" },
};

function StatTile({ label, value, sub, highlight = false }: { label: string; value: string; sub?: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${highlight ? "border-blue-200 bg-blue-50/60" : "border-stone-200 bg-stone-50/80"}`}>
      <p className={`text-[11px] font-semibold uppercase tracking-wider ${highlight ? "text-blue-700" : "text-stone-500"}`}>{label}</p>
      <p className={`mt-1 font-display text-2xl font-extrabold tracking-tight tabular-nums ${highlight ? "text-blue-950" : "text-stone-950"}`}>{value}</p>
      {sub ? <p className="mt-0.5 text-xs text-stone-500">{sub}</p> : null}
    </div>
  );
}

function BusinessDocBuilder({ kind }: { kind: DocKind }) {
  const printRef = useRef<HTMLDivElement>(null);
  const [template, setTemplate] = useState<TemplateId>("modern-clean");
  const [currency, setCurrency] = useState<(typeof CURRENCIES)[number]["sym"]>("$");
  const [biz, setBiz] = useState("ToolkitPro Studio");
  const [bizAddr, setBizAddr] = useState("123 Market St\nSan Francisco, CA");
  const [client, setClient] = useState("Acme Labs");
  const [clientAddr, setClientAddr] = useState("45 Broadway\nNew York, NY");
  const [number, setNumber] = useState(
    kind === "invoice" ? "INV-1042" : kind === "credit" ? "CN-009" : kind === "po" ? "PO-771" : "QU-2201",
  );
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [due, setDue] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [ref, setRef] = useState("Original INV-1040");
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(10);
  const [notes, setNotes] = useState("Thank you for your business. Payment is due within 30 days.");
  const [logo, setLogo] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([
    { description: kind === "credit" ? "Service credit — onboarding" : "Product design & consulting", qty: 1, rate: kind === "credit" ? -1200 : 1200 },
    { description: "Frontend implementation", qty: 10, rate: 95 },
  ]);

  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.qty * l.rate, 0), [lines]);
  const discountAmt = subtotal * (discount / 100);
  const taxable = subtotal - discountAmt;
  const taxAmt = taxable * (tax / 100);
  const total = taxable + taxAmt;

  const title =
    kind === "invoice" ? "Invoice" : kind === "credit" ? "Credit Note" : kind === "po" ? "Purchase Order" : "Quote";

  const onLogo = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setLogo(String(r.result));
    r.readAsDataURL(f);
  };

  const downloadPdf = async () => {
    const el = printRef.current;
    if (!el) return;
    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");
    const canvas = await html2canvas(el, { scale: 2, useCORS: true });
    const img = canvas.toDataURL("image/png");
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pw = doc.internal.pageSize.getWidth();
    const ph = (canvas.height * pw) / canvas.width;
    doc.addImage(img, "PNG", 0, 0, pw, Math.min(ph, doc.internal.pageSize.getHeight()));
    doc.save(`${number.toLowerCase()}.pdf`);
  };

  const th = templates[template];
  const updateLine = (i: number, patch: Partial<Line>) => {
    setLines((prev) => prev.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  };

  return (
    <ToolSurface title={`${title} Studio`}>
      {/* Template & Currency Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50/80 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-stone-500">Theme:</span>
          {(Object.keys(templates) as TemplateId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTemplate(id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                template === id ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              {templates[id].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-stone-500">Currency:</span>
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCurrency(c.sym)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                currency === c.sym ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              {c.sym} {c.code}
            </button>
          ))}
        </div>
      </div>

      {/* Form Inputs */}
      <div className="no-print grid gap-4 md:grid-cols-2">
        <Field label="Your Business Name"><input value={biz} onChange={(e) => setBiz(e.target.value)} className="w-full" /></Field>
        <Field label="Client Name"><input value={client} onChange={(e) => setClient(e.target.value)} className="w-full" /></Field>
        <Field label="Your Address"><textarea value={bizAddr} onChange={(e) => setBizAddr(e.target.value)} rows={2} className="w-full" /></Field>
        <Field label="Client Address"><textarea value={clientAddr} onChange={(e) => setClientAddr(e.target.value)} rows={2} className="w-full" /></Field>
      </div>

      <div className="no-print grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Field label="Document #"><input value={number} onChange={(e) => setNumber(e.target.value)} className="w-full font-mono" /></Field>
        <Field label="Issue Date"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full" /></Field>
        <Field label={kind === "quote" ? "Valid Until" : kind === "credit" ? "Reference" : kind === "po" ? "Delivery Date" : "Due Date"}>
          {kind === "credit" ? (
            <input value={ref} onChange={(e) => setRef(e.target.value)} className="w-full" />
          ) : (
            <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="w-full" />
          )}
        </Field>
        <Field label="Discount (%)"><input type="number" min={0} max={100} value={discount} onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)} className="w-full" /></Field>
        <Field label="Tax (%)"><input type="number" min={0} max={100} value={tax} onChange={(e) => setTax(parseFloat(e.target.value) || 0)} className="w-full" /></Field>
      </div>

      {/* Logo Upload + Line Items */}
      <div className="no-print space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">Line Items</span>
          <label className="cursor-pointer rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50">
            {logo ? "Change logo" : "+ Upload logo"}
            <input type="file" accept="image/*" onChange={(e) => onLogo(e.target.files)} className="hidden" />
          </label>
        </div>

        {lines.map((line, i) => (
          <div key={i} className="grid grid-cols-12 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50/70 p-2.5">
            <input
              className="col-span-6 text-sm"
              value={line.description}
              onChange={(e) => updateLine(i, { description: e.target.value })}
              placeholder="Item description"
            />
            <input
              type="number"
              className="col-span-2 text-sm"
              value={line.qty}
              onChange={(e) => updateLine(i, { qty: parseFloat(e.target.value) || 0 })}
              aria-label="Quantity"
            />
            <input
              type="number"
              className="col-span-3 text-sm"
              value={line.rate}
              onChange={(e) => updateLine(i, { rate: parseFloat(e.target.value) || 0 })}
              aria-label="Rate"
            />
            <button
              type="button"
              onClick={() => setLines((prev) => prev.filter((_, idx) => idx !== i))}
              aria-label="Delete line"
              className="col-span-1 flex justify-center rounded-lg p-1.5 text-stone-400 hover:bg-stone-200/70 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}

        <GhostButton onClick={() => setLines((l) => [...l, { description: "", qty: 1, rate: 0 }])}>
          <Plus className="h-4 w-4" />
          Add line item
        </GhostButton>
      </div>

      <div className="no-print">
        <Field label="Notes / Payment Instructions">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="w-full" />
        </Field>
      </div>

      <div className="no-print flex flex-wrap gap-2.5 pt-1">
        <PrimaryButton onClick={() => void downloadPdf()}>
          <Download className="h-4 w-4" />
          Download PDF
        </PrimaryButton>
        <GhostButton onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print
        </GhostButton>
      </div>

      {/* Live Document Preview */}
      <div className="mt-4 rounded-2xl border border-stone-200 bg-stone-100/70 p-4 sm:p-6">
        <p className="no-print mb-3 text-center text-[11px] font-semibold uppercase tracking-wider text-stone-500">
          Live Document Preview
        </p>
        <div ref={printRef} className={`${th.outer} print-area mx-auto max-w-3xl rounded-xl border border-stone-200 bg-white p-6 shadow-card sm:p-8`}>
          <div className={`flex flex-wrap items-start justify-between gap-4 rounded-xl border p-4 ${th.accent}`}>
            <div>
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo} alt="Company logo" className="mb-2 h-11 object-contain" />
              ) : null}
              <h2 className={th.head}>{title}</h2>
              <p className="mt-1 text-sm font-semibold text-stone-800">{biz}</p>
              <pre className="mt-1 whitespace-pre-wrap font-sans text-xs text-stone-600">{bizAddr}</pre>
            </div>
            <div className="text-right text-sm">
              <p className="font-mono font-bold text-stone-950">{number}</p>
              <p className="mt-1 text-xs text-stone-600">Issued: {date}</p>
              <p className="text-xs text-stone-600">
                {kind === "credit" ? `Ref: ${ref}` : kind === "quote" ? `Valid: ${due}` : kind === "po" ? `Delivery: ${due}` : `Due: ${due}`}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Bill To</p>
            <p className="mt-1 font-semibold text-stone-900">{client}</p>
            <pre className="mt-0.5 whitespace-pre-wrap font-sans text-xs text-stone-600">{clientAddr}</pre>
          </div>

          <table className="mt-6 w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-left text-[11px] uppercase tracking-wider text-stone-500">
                <th className="py-2.5">Description</th>
                <th className="py-2.5 text-right">Qty</th>
                <th className="py-2.5 text-right">Rate</th>
                <th className="py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((l, i) => (
                <tr key={i} className="border-b border-stone-100">
                  <td className="py-2.5 text-stone-800">{l.description || "—"}</td>
                  <td className="py-2.5 text-right tabular-nums">{l.qty}</td>
                  <td className="py-2.5 text-right tabular-nums">{currency}{l.rate.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-medium tabular-nums">{currency}{(l.qty * l.rate).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-5 flex justify-end">
            <div className="w-60 space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-600"><span>Subtotal</span><span className="tabular-nums">{currency}{subtotal.toFixed(2)}</span></div>
              {discount > 0 ? (
                <div className="flex justify-between text-emerald-700"><span>Discount ({discount}%)</span><span className="tabular-nums">-{currency}{discountAmt.toFixed(2)}</span></div>
              ) : null}
              <div className="flex justify-between text-stone-600"><span>Tax ({tax}%)</span><span className="tabular-nums">{currency}{taxAmt.toFixed(2)}</span></div>
              <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-950">
                <span>Total</span>
                <span className="tabular-nums">{currency}{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {notes ? <p className="mt-6 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-500">{notes}</p> : null}
        </div>
      </div>
    </ToolSurface>
  );
}

export const InvoiceGenerator = () => <BusinessDocBuilder kind="invoice" />;
export const CreditNoteGenerator = () => <BusinessDocBuilder kind="credit" />;
export const PurchaseOrderGenerator = () => <BusinessDocBuilder kind="po" />;
export const QuoteGenerator = () => <BusinessDocBuilder kind="quote" />;

export function ProfitMarginCalculator() {
  const [rev, setRev] = useState("12000");
  const [cost, setCost] = useState("7800");
  const r = parseFloat(rev) || 0;
  const c = parseFloat(cost) || 0;
  const profit = r - c;
  const margin = r ? (profit / r) * 100 : 0;
  const markup = c ? (profit / c) * 100 : 0;
  return (
    <ToolSurface title="Profit Margin & Markup Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Revenue / Selling Price ($)"><input type="number" value={rev} onChange={(e) => setRev(e.target.value)} className="w-full" /></Field>
        <Field label="Cost ($)"><input type="number" value={cost} onChange={(e) => setCost(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Profit Margin" value={`${margin.toFixed(2)}%`} highlight />
        <StatTile label="Gross Profit" value={`$${profit.toFixed(2)}`} />
        <StatTile label="Markup" value={`${markup.toFixed(2)}%`} />
      </div>
    </ToolSurface>
  );
}

export function BreakEvenCalculator() {
  const [fixed, setFixed] = useState("18000");
  const [price, setPrice] = useState("120");
  const [varc, setVarc] = useState("55");
  const f = parseFloat(fixed) || 0;
  const p = parseFloat(price) || 0;
  const v = parseFloat(varc) || 0;
  const cm = p - v;
  const units = cm > 0 ? Math.ceil(f / cm) : null;
  return (
    <ToolSurface title="Break-Even Point Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Fixed Costs ($)"><input type="number" value={fixed} onChange={(e) => setFixed(e.target.value)} className="w-full" /></Field>
        <Field label="Price per Unit ($)"><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full" /></Field>
        <Field label="Variable Cost / Unit ($)"><input type="number" value={varc} onChange={(e) => setVarc(e.target.value)} className="w-full" /></Field>
      </div>
      {units != null ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatTile label="Break-Even Units" value={`${units.toLocaleString()} units`} highlight />
          <StatTile label="Break-Even Revenue" value={`$${(units * p).toLocaleString()}`} />
          <StatTile label="Contribution / Unit" value={`$${cm.toFixed(2)}`} />
        </div>
      ) : (
        <p className="text-sm font-medium text-amber-700">Price per unit must exceed variable cost per unit.</p>
      )}
    </ToolSurface>
  );
}

export function RoiCalculator() {
  const [gain, setGain] = useState("14500");
  const [spent, setSpent] = useState("9000");
  const g = parseFloat(gain) || 0;
  const s = parseFloat(spent) || 0;
  const net = g - s;
  const roi = s ? (net / s) * 100 : 0;
  return (
    <ToolSurface title="Return on Investment (ROI) Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Final Value / Revenue ($)"><input type="number" value={gain} onChange={(e) => setGain(e.target.value)} className="w-full" /></Field>
        <Field label="Initial Investment ($)"><input type="number" value={spent} onChange={(e) => setSpent(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <StatTile label="ROI" value={`${roi >= 0 ? "+" : ""}${roi.toFixed(2)}%`} highlight />
        <StatTile label="Net Profit / Loss" value={`${net >= 0 ? "+" : "-"}$${Math.abs(net).toLocaleString()}`} />
      </div>
    </ToolSurface>
  );
}

export function HourlyRateCalculator() {
  const [goal, setGoal] = useState("120000");
  const [billable, setBillable] = useState("1200");
  const g = parseFloat(goal) || 0;
  const b = parseFloat(billable) || 1;
  const rate = g / b;
  return (
    <ToolSurface title="Freelance Hourly Rate Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Annual Income Goal ($)"><input type="number" value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full" /></Field>
        <Field label="Billable Hours / Year"><input type="number" value={billable} onChange={(e) => setBillable(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Target Hourly Rate" value={`$${rate.toFixed(2)}/hr`} highlight />
        <StatTile label="Daily Rate (8h)" value={`$${(rate * 8).toFixed(0)}/day`} />
        <StatTile label="Weekly Target (25h)" value={`$${(rate * 25).toFixed(0)}/wk`} />
      </div>
    </ToolSurface>
  );
}

export function CommissionCalculator() {
  const [rev, setRev] = useState("48000");
  const [pct, setPct] = useState("8");
  const r = parseFloat(rev) || 0;
  const p = parseFloat(pct) || 0;
  const comm = (r * p) / 100;
  return (
    <ToolSurface title="Sales Commission Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Total Sales Revenue ($)"><input type="number" value={rev} onChange={(e) => setRev(e.target.value)} className="w-full" /></Field>
        <Field label="Commission Rate (%)"><input type="number" step="0.5" value={pct} onChange={(e) => setPct(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <StatTile label="Commission Payout" value={`$${comm.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} highlight />
        <StatTile label="Net Retained Revenue" value={`$${(r - comm).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
      </div>
    </ToolSurface>
  );
}

export function MarkupCalculator() {
  const [cost, setCost] = useState("40");
  const [markup, setMarkup] = useState("35");
  const c = parseFloat(cost) || 0;
  const m = parseFloat(markup) || 0;
  const price = c * (1 + m / 100);
  const profit = price - c;
  const margin = price ? (profit / price) * 100 : 0;
  return (
    <ToolSurface title="Markup Pricing Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Unit Cost ($)"><input type="number" value={cost} onChange={(e) => setCost(e.target.value)} className="w-full" /></Field>
        <Field label="Markup (%)"><input type="number" value={markup} onChange={(e) => setMarkup(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Selling Price" value={`$${price.toFixed(2)}`} highlight />
        <StatTile label="Gross Profit" value={`$${profit.toFixed(2)}`} />
        <StatTile label="Resulting Margin" value={`${margin.toFixed(1)}%`} />
      </div>
    </ToolSurface>
  );
}

export function PaystubLiteGenerator() {
  const printRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("Alex Rivera");
  const [period, setPeriod] = useState("Dec 1 – Dec 31, 2026");
  const [gross, setGross] = useState("5400");
  const [ded, setDed] = useState("1320");
  const g = parseFloat(gross) || 0;
  const d = parseFloat(ded) || 0;
  const net = g - d;

  const pdf = async () => {
    const el = printRef.current;
    if (!el) return;
    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");
    const canvas = await html2canvas(el, { scale: 2 });
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.addImage(canvas.toDataURL("image/png"), "PNG", 40, 40, 500, (canvas.height * 500) / canvas.width);
    doc.save("paystub.pdf");
  };

  return (
    <ToolSurface title="Contractor Pay Stub Generator">
      <div className="no-print grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Recipient Name"><input value={name} onChange={(e) => setName(e.target.value)} className="w-full" /></Field>
        <Field label="Pay Period"><input value={period} onChange={(e) => setPeriod(e.target.value)} className="w-full" /></Field>
        <Field label="Gross Earnings ($)"><input type="number" value={gross} onChange={(e) => setGross(e.target.value)} className="w-full" /></Field>
        <Field label="Deductions ($)"><input type="number" value={ded} onChange={(e) => setDed(e.target.value)} className="w-full" /></Field>
      </div>
      <PrimaryButton onClick={() => void pdf()} className="no-print">
        <Download className="h-4 w-4" />
        Download Pay Stub PDF
      </PrimaryButton>
      <div ref={printRef} className="mx-auto max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle">
        <div className="flex items-start justify-between border-b border-stone-200 pb-4">
          <div>
            <p className="font-display text-lg font-bold text-stone-950">Earnings Statement</p>
            <p className="text-xs text-stone-500">{period}</p>
          </div>
          <p className="text-sm font-semibold text-stone-800">{name}</p>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-stone-600">Gross Earnings</span><span className="font-mono font-semibold">${g.toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-stone-600">Total Deductions</span><span className="font-mono text-red-700">-${d.toFixed(2)}</span></div>
          <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold text-stone-950">
            <span>Net Pay</span>
            <span className="font-mono">${net.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </ToolSurface>
  );
}

export function ReceiptLiteGenerator() {
  const printRef = useRef<HTMLDivElement>(null);
  const [store, setStore] = useState("ToolkitPro Coffee & Goods");
  const [items, setItems] = useState("Flat White Coffee 5.50\nNotebook Set 14.00\nDelivery Fee 2.50");
  const total = useMemo(
    () =>
      items.split("\n").reduce((s, line) => {
        const m = line.match(/(\d+\.?\d*)\s*$/);
        return s + (m ? parseFloat(m[1]) : 0);
      }, 0),
    [items],
  );

  const pdf = async () => {
    const el = printRef.current;
    if (!el) return;
    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");
    const canvas = await html2canvas(el, { scale: 2 });
    const doc = new jsPDF({ unit: "pt", format: [280, 420] });
    doc.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, 260, (canvas.height * 260) / canvas.width);
    doc.save("receipt.pdf");
  };

  return (
    <ToolSurface title="Sales Receipt Generator">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-7">
          <Field label="Store / Business Name"><input value={store} onChange={(e) => setStore(e.target.value)} className="w-full" /></Field>
          <Field label="Items (end each line with price)">
            <textarea value={items} onChange={(e) => setItems(e.target.value)} rows={6} className="w-full font-mono text-sm" />
          </Field>
          <PrimaryButton onClick={() => void pdf()}>
            <Download className="h-4 w-4" />
            Download Receipt PDF
          </PrimaryButton>
        </div>
        <div className="flex items-start justify-center md:col-span-5">
          <div ref={printRef} className="w-64 rounded-xl border border-stone-200 bg-white p-5 font-mono text-xs shadow-card">
            <p className="border-b border-dashed border-stone-300 pb-3 text-center text-sm font-bold text-stone-950">{store}</p>
            <pre className="mt-3 whitespace-pre-wrap leading-6 text-stone-700">{items}</pre>
            <p className="mt-3 border-t border-dashed border-stone-300 pt-3 text-center text-sm font-bold text-stone-950">
              TOTAL ${total.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </ToolSurface>
  );
}

export function BusinessLoanCalculator() {
  const [p, setP] = useState("50000");
  const [apr, setApr] = useState("9.25");
  const [y, setY] = useState("5");
  const principal = parseFloat(p) || 0;
  const rate = parseFloat(apr) || 0;
  const months = Math.round((parseFloat(y) || 0) * 12);
  const r = rate / 1200;
  const pay = !principal || !months ? 0 : r === 0 ? principal / months : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const total = pay * months;
  const interest = Math.max(0, total - principal);
  return (
    <ToolSurface title="Business Loan Amortization Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Loan Amount ($)"><input type="number" value={p} onChange={(e) => setP(e.target.value)} className="w-full" /></Field>
        <Field label="APR (%)"><input type="number" step="0.25" value={apr} onChange={(e) => setApr(e.target.value)} className="w-full" /></Field>
        <Field label="Term (Years)"><input type="number" value={y} onChange={(e) => setY(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Monthly Payment" value={`$${pay.toFixed(2)}`} highlight />
        <StatTile label="Total Interest" value={`$${interest.toFixed(2)}`} />
        <StatTile label="Total Repayment" value={`$${total.toFixed(2)}`} />
      </div>
    </ToolSurface>
  );
}

export function InvoiceDueDateCalculator() {
  const [start, setStart] = useState(() => new Date().toISOString().slice(0, 10));
  const [net, setNet] = useState("30");
  const res = useMemo(() => {
    const d = new Date(`${start}T00:00:00`);
    const n = parseInt(net, 10) || 0;
    if (isNaN(d.getTime())) return null;
    d.setDate(d.getDate() + n);
    const dayName = d.toLocaleDateString("en-US", { weekday: "long" });
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    return {
      iso: d.toISOString().slice(0, 10),
      pretty: d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      dayName,
      isWeekend,
    };
  }, [start, net]);

  return (
    <ToolSurface title="Invoice Net Terms Due Date Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Invoice Issue Date"><input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="w-full" /></Field>
        <Field label="Payment Terms (Net Days)"><input type="number" value={net} onChange={(e) => setNet(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="flex flex-wrap gap-2">
        {["7", "15", "30", "45", "60", "90"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setNet(d)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              net === d ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
            }`}
          >
            Net {d}
          </button>
        ))}
      </div>
      {res ? (
        <StatTile
          label="Payment Due Date"
          value={res.pretty}
          sub={`${res.dayName}${res.isWeekend ? " (falls on a weekend — consider next business day)" : ""}`}
          highlight
        />
      ) : null}
    </ToolSurface>
  );
}

export function ChurnImpactCalculator() {
  const [mrr, setMrr] = useState("85000");
  const [churn, setChurn] = useState("2.5");
  const m = parseFloat(mrr) || 0;
  const c = (parseFloat(churn) || 0) / 100;
  const monthlyLost = m * c;
  const afterYear = m * Math.pow(1 - c, 12);
  const annualImpact = (m - afterYear) * 12;

  return (
    <ToolSurface title="SaaS Churn Impact Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Current MRR ($)"><input type="number" value={mrr} onChange={(e) => setMrr(e.target.value)} className="w-full" /></Field>
        <Field label="Monthly Churn Rate (%)"><input type="number" step="0.1" value={churn} onChange={(e) => setChurn(e.target.value)} className="w-full" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile label="Monthly MRR Lost" value={`-$${Math.round(monthlyLost).toLocaleString()}`} highlight />
        <StatTile label="MRR After 12 Months" value={`$${Math.round(afterYear).toLocaleString()}`} sub="Assuming zero new sales" />
        <StatTile label="Annualized ARR Impact" value={`-$${Math.round(annualImpact).toLocaleString()}`} />
      </div>
    </ToolSurface>
  );
}
