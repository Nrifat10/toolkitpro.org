"use client";

import { useMemo, useRef, useState } from "react";
import { Field, PrimaryButton, ToolSurface } from "../ui-shell";

type TemplateId = "modern-clean" | "corporate" | "minimal" | "creative" | "classic";

type DocKind = "invoice" | "credit" | "po" | "quote";

interface Line {
  description: string;
  qty: number;
  rate: number;
}

const templates: Record<TemplateId, { outer: string; head: string; accent: string }> = {
  "modern-clean": { outer: "font-sans text-slate-800", head: "text-2xl font-semibold tracking-tight text-slate-900", accent: "border-sky-200 bg-sky-50/80" },
  corporate: { outer: "font-sans text-slate-900", head: "text-xl font-bold uppercase tracking-[0.2em] text-slate-800", accent: "border-slate-300 bg-slate-100" },
  minimal: { outer: "font-sans text-slate-700", head: "text-lg font-medium text-black", accent: "border-slate-200 bg-white" },
  creative: { outer: "font-sans text-slate-800", head: "text-3xl font-extrabold bg-gradient-to-r from-sky-600 to-violet-600 bg-clip-text text-transparent", accent: "border-violet-200 bg-violet-50/60" },
  classic: { outer: "font-serif text-slate-900", head: "text-2xl font-semibold", accent: "border-double border-amber-800/40 bg-amber-50/30" },
};

function BusinessDocBuilder({ kind }: { kind: DocKind }) {
  const printRef = useRef<HTMLDivElement>(null);
  const [template, setTemplate] = useState<TemplateId>("modern-clean");
  const [biz, setBiz] = useState("ToolkitPro Studio");
  const [bizAddr, setBizAddr] = useState("123 Cloud Way\nSan Francisco, CA");
  const [client, setClient] = useState("Acme Labs");
  const [clientAddr, setClientAddr] = useState("45 Market St\nNew York, NY");
  const [number, setNumber] = useState(kind === "invoice" ? "INV-1042" : kind === "credit" ? "CN-009" : kind === "po" ? "PO-771" : "QU-2201");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [due, setDue] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [ref, setRef] = useState("Original INV-1040");
  const [tax, setTax] = useState(10);
  const [notes, setNotes] = useState("Thank you for your business.");
  const [logo, setLogo] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([
    { description: kind === "credit" ? "Service credit — onboarding" : "Consulting sprint", qty: 1, rate: kind === "credit" ? -1200 : 1200 },
    { description: "Implementation support", qty: 10, rate: 95 },
  ]);

  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.qty * l.rate, 0), [lines]);
  const taxAmt = subtotal * (tax / 100);
  const total = subtotal + taxAmt;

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
    doc.save(`toolkitpro-${kind}.pdf`);
  };

  const print = () => window.print();

  const th = templates[template];

  const updateLine = (i: number, patch: Partial<Line>) => {
    setLines((prev) => prev.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  };

  return (
    <ToolSurface title={`${title} (${template.replace("-", " ")})`}>
      <div className="no-print grid gap-3 lg:grid-cols-2">
        <Field label="Template">
          <select value={template} onChange={(e) => setTemplate(e.target.value as TemplateId)} className="w-full rounded-xl border px-3 py-2 text-sm">
            {(Object.keys(templates) as TemplateId[]).map((id) => (
              <option key={id} value={id}>{id.replace("-", " ")}</option>
            ))}
          </select>
        </Field>
        <Field label="Logo upload">
          <input type="file" accept="image/*" onChange={(e) => onLogo(e.target.files)} className="text-sm" />
        </Field>
        <Field label="Your business">
          <input value={biz} onChange={(e) => setBiz(e.target.value)} className="w-full rounded border px-2 py-1 text-sm" />
        </Field>
        <Field label="Client">
          <input value={client} onChange={(e) => setClient(e.target.value)} className="w-full rounded border px-2 py-1 text-sm" />
        </Field>
        <Field label="Your address">
          <textarea value={bizAddr} onChange={(e) => setBizAddr(e.target.value)} rows={2} className="w-full rounded border px-2 py-1 text-sm" />
        </Field>
        <Field label="Client address">
          <textarea value={clientAddr} onChange={(e) => setClientAddr(e.target.value)} rows={2} className="w-full rounded border px-2 py-1 text-sm" />
        </Field>
        <Field label="Document #"><input value={number} onChange={(e) => setNumber(e.target.value)} className="w-full rounded border px-2 py-1 text-sm" /></Field>
        <Field label="Date"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded border px-2 py-1 text-sm" /></Field>
        <Field label={kind === "quote" ? "Valid until" : kind === "credit" ? "Reference" : kind === "po" ? "Expected delivery" : "Due date"}>
          {kind === "credit" ? (
            <input value={ref} onChange={(e) => setRef(e.target.value)} className="w-full rounded border px-2 py-1 text-sm" />
          ) : (
            <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="w-full rounded border px-2 py-1 text-sm" />
          )}
        </Field>
        <Field label="Tax %"><input type="number" value={tax} onChange={(e) => setTax(parseFloat(e.target.value) || 0)} className="w-full rounded border px-2 py-1 text-sm" /></Field>
        <div className="lg:col-span-2 space-y-2">
          <p className="text-xs font-medium uppercase text-slate-500">Line items</p>
          {lines.map((line, i) => (
            <div key={i} className="flex flex-wrap gap-2 rounded-lg border border-slate-200 p-2">
              <input className="min-w-[140px] flex-1 rounded border px-2 py-1 text-sm" value={line.description} onChange={(e) => updateLine(i, { description: e.target.value })} placeholder="Description" />
              <input type="number" className="w-20 rounded border px-2 py-1 text-sm" value={line.qty} onChange={(e) => updateLine(i, { qty: parseFloat(e.target.value) || 0 })} />
              <input type="number" className="w-28 rounded border px-2 py-1 text-sm" value={line.rate} onChange={(e) => updateLine(i, { rate: parseFloat(e.target.value) || 0 })} />
            </div>
          ))}
          <button type="button" className="text-sm text-violet-600 underline" onClick={() => setLines((l) => [...l, { description: "", qty: 1, rate: 0 }])}>+ Add line</button>
        </div>
        <div className="lg:col-span-2">
          <Field label="Notes">
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="w-full rounded border px-2 py-1 text-sm" />
          </Field>
        </div>
        <div className="flex flex-wrap gap-2 lg:col-span-2">
          <PrimaryButton onClick={() => void downloadPdf()}>Download PDF</PrimaryButton>
          <button type="button" onClick={print} className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">Print</button>
        </div>
      </div>

      <div ref={printRef} className={`${th.outer} print-area mx-auto mt-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm`}>
        <div className={`flex flex-wrap items-start justify-between gap-4 border-b pb-4 ${th.accent} -mx-2 rounded-t-xl px-4 py-3`}>
          <div>
            {logo ? (
              // Logo is user-provided data URL; next/image remote patterns cannot cover dynamic blob/data URLs.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="" className="mb-2 h-12 object-contain" />
            ) : null}
            <h2 className={th.head}>{title}</h2>
            <p className="mt-1 text-sm text-slate-600">{biz}</p>
            <pre className="mt-2 whitespace-pre-wrap text-xs text-slate-600">{bizAddr}</pre>
          </div>
          <div className="text-right text-sm">
            <p className="font-semibold">{number}</p>
            <p>Date: {date}</p>
            <p>{kind === "credit" ? `Ref: ${ref}` : kind === "quote" ? `Valid: ${due}` : kind === "po" ? `Delivery: ${due}` : `Due: ${due}`}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase text-slate-600">Bill to</p>
            <p className="font-medium">{client}</p>
            <pre className="whitespace-pre-wrap text-sm text-slate-600">{clientAddr}</pre>
          </div>
        </div>
        <table className="mt-6 w-full text-sm">
          <thead>
            <tr className="border-b text-left text-xs uppercase text-slate-500">
              <th className="py-2">Item</th>
              <th className="py-2">Qty</th>
              <th className="py-2">Rate</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="py-2">{l.description}</td>
                <td>{l.qty}</td>
                <td>${l.rate.toFixed(2)}</td>
                <td className="text-right">${(l.qty * l.rate).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 flex justify-end">
          <div className="w-56 space-y-1 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax ({tax}%)</span><span>${taxAmt.toFixed(2)}</span></div>
            <div className="flex justify-between border-t pt-2 text-base font-semibold"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
        {notes ? <p className="mt-6 text-xs text-slate-500">{notes}</p> : null}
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
  const out = useMemo(() => {
    const r = parseFloat(rev);
    const c = parseFloat(cost);
    if (!r) return null;
    const margin = ((r - c) / r) * 100;
    const markup = c ? ((r - c) / c) * 100 : 0;
    return { margin, markup };
  }, [rev, cost]);
  return (
    <ToolSurface title="Margin / markup">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Revenue"><input value={rev} onChange={(e) => setRev(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Cost"><input value={cost} onChange={(e) => setCost(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {out ? <p className="mt-3 text-sm">Margin <strong>{out.margin.toFixed(2)}%</strong> — Markup <strong>{out.markup.toFixed(2)}%</strong></p> : null}
    </ToolSurface>
  );
}

export function BreakEvenCalculator() {
  const [fixed, setFixed] = useState("18000");
  const [price, setPrice] = useState("120");
  const [varc, setVarc] = useState("55");
  const units = useMemo(() => {
    const f = parseFloat(fixed);
    const p = parseFloat(price);
    const v = parseFloat(varc);
    const cm = p - v;
    if (cm <= 0) return null;
    return Math.ceil(f / cm);
  }, [fixed, price, varc]);
  return (
    <ToolSurface title="Break-even units">
      <div className="grid grid-cols-3 gap-2">
        <Field label="Fixed costs"><input value={fixed} onChange={(e) => setFixed(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Price / unit"><input value={price} onChange={(e) => setPrice(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Variable / unit"><input value={varc} onChange={(e) => setVarc(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {units != null ? <p className="mt-3 font-semibold">{units} units to break even</p> : <p className="mt-3 text-amber-700">Contribution margin must be positive.</p>}
    </ToolSurface>
  );
}

export function RoiCalculator() {
  const [gain, setGain] = useState("3400");
  const [spent, setSpent] = useState("9000");
  const roi = useMemo(() => {
    const s = parseFloat(spent);
    if (!s) return null;
    return ((parseFloat(gain) - s) / s) * 100;
  }, [gain, spent]);
  return (
    <ToolSurface title="ROI %">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Gain (final value)"><input value={gain} onChange={(e) => setGain(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Spent (cost)"><input value={spent} onChange={(e) => setSpent(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      {roi != null ? <p className="mt-3 text-xl font-bold text-violet-700">{roi.toFixed(2)}%</p> : null}
    </ToolSurface>
  );
}

export function HourlyRateCalculator() {
  const [goal, setGoal] = useState("120000");
  const [billable, setBillable] = useState("1200");
  const rate = useMemo(() => {
    const g = parseFloat(goal);
    const b = parseFloat(billable);
    if (!b) return 0;
    return g / b;
  }, [goal, billable]);
  return (
    <ToolSurface title="Target hourly">
      <Field label="Annual billable goal ($)"><input value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Billable hours / yr"><input value={billable} onChange={(e) => setBillable(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 font-semibold">${rate.toFixed(2)} / hr</p>
    </ToolSurface>
  );
}

export function CommissionCalculator() {
  const [rev, setRev] = useState("48000");
  const [pct, setPct] = useState("8");
  const comm = useMemo(() => (parseFloat(rev) * parseFloat(pct)) / 100, [rev, pct]);
  return (
    <ToolSurface title="Flat commission">
      <Field label="Revenue"><input value={rev} onChange={(e) => setRev(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Percent"><input value={pct} onChange={(e) => setPct(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 text-lg font-bold">${comm.toFixed(2)}</p>
    </ToolSurface>
  );
}

export function MarkupCalculator() {
  const [cost, setCost] = useState("40");
  const [markup, setMarkup] = useState("35");
  const price = useMemo(() => parseFloat(cost) * (1 + parseFloat(markup) / 100), [cost, markup]);
  return (
    <ToolSurface title="Cost + markup">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Cost"><input value={cost} onChange={(e) => setCost(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Markup %"><input value={markup} onChange={(e) => setMarkup(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <p className="mt-3 text-xl font-semibold">Price: ${price.toFixed(2)}</p>
    </ToolSurface>
  );
}

export function PaystubLiteGenerator() {
  const printRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("Alex Rivera");
  const [gross, setGross] = useState("5400");
  const [ded, setDed] = useState("1320");
  const net = parseFloat(gross) - parseFloat(ded);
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
    <ToolSurface title="Simple pay stub">
      <div className="grid gap-2 sm:grid-cols-3 no-print">
        <Field label="Name"><input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Gross"><input value={gross} onChange={(e) => setGross(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Deductions"><input value={ded} onChange={(e) => setDed(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <PrimaryButton onClick={() => void pdf()}>PDF</PrimaryButton>
      </div>
      <div ref={printRef} className="mx-auto mt-4 max-w-md rounded-xl border border-slate-200 bg-white p-6 font-mono text-sm">
        <p className="font-bold">Earnings statement</p>
        <p>{name}</p>
        <p>Gross: ${parseFloat(gross).toFixed(2)}</p>
        <p>Deductions: ${parseFloat(ded).toFixed(2)}</p>
        <p className="mt-2 font-bold">Net pay: ${net.toFixed(2)}</p>
      </div>
    </ToolSurface>
  );
}

export function ReceiptLiteGenerator() {
  const printRef = useRef<HTMLDivElement>(null);
  const [store, setStore] = useState("ToolkitPro Store");
  const [items, setItems] = useState("Flat white 5.50\nBadge 12.00");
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
    <ToolSurface title="Thermal-style receipt">
      <Field label="Store"><input value={store} onChange={(e) => setStore(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <textarea value={items} onChange={(e) => setItems(e.target.value)} rows={5} className="mt-2 w-full rounded border font-mono text-sm" />
      <PrimaryButton onClick={() => void pdf()} className="mt-3">PDF</PrimaryButton>
      <div ref={printRef} className="mx-auto mt-4 w-56 rounded border bg-white p-4 font-mono text-xs">
        <p className="text-center font-bold">{store}</p>
        <pre className="mt-2 whitespace-pre-wrap">{items}</pre>
        <p className="mt-2 border-t pt-2 text-center font-bold">Total ${total.toFixed(2)}</p>
      </div>
    </ToolSurface>
  );
}

export function BusinessLoanCalculator() {
  const [p, setP] = useState("50000");
  const [apr, setApr] = useState("9.25");
  const [y, setY] = useState("7");
  const pay = useMemo(() => {
    const principal = parseFloat(p);
    const rate = parseFloat(apr);
    const months = Math.round(parseFloat(y) * 12);
    if (!principal || !months) return 0;
    const r = rate / 1200;
    if (r === 0) return principal / months;
    return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [p, apr, y]);
  return (
    <ToolSurface title="Business loan payment">
      <div className="grid grid-cols-3 gap-2">
        <Field label="Principal"><input value={p} onChange={(e) => setP(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="APR %"><input value={apr} onChange={(e) => setApr(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
        <Field label="Years"><input value={y} onChange={(e) => setY(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      </div>
      <p className="mt-3 font-semibold">Monthly: ${pay.toFixed(2)}</p>
    </ToolSurface>
  );
}

export function InvoiceDueDateCalculator() {
  const [start, setStart] = useState(new Date().toISOString().slice(0, 10));
  const [net, setNet] = useState("30");
  const due = useMemo(() => {
    const d = new Date(start);
    const n = parseInt(net, 10) || 0;
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  }, [start, net]);
  return (
    <ToolSurface title="Net terms due date">
      <Field label="Invoice date"><input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Net days"><input value={net} onChange={(e) => setNet(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 font-medium">Due (calendar days): {due}</p>
    </ToolSurface>
  );
}

export function ChurnImpactCalculator() {
  const [mrr, setMrr] = useState("85000");
  const [churn, setChurn] = useState("2.5");
  const lost = useMemo(() => (parseFloat(mrr) * parseFloat(churn)) / 100, [mrr, churn]);
  return (
    <ToolSurface title="MRR at risk">
      <Field label="MRR $"><input value={mrr} onChange={(e) => setMrr(e.target.value)} className="w-full rounded border px-2 py-1" /></Field>
      <Field label="Churn % / period"><input value={churn} onChange={(e) => setChurn(e.target.value)} className="mt-2 w-full rounded border px-2 py-1" /></Field>
      <p className="mt-3 text-lg font-bold text-rose-600">~${lost.toFixed(0)} revenue at risk</p>
    </ToolSurface>
  );
}
