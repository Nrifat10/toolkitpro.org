"use client";

/**
 * PremiumToolCard — Redesigned Edition
 * ✅ SEO-safe    — h2 heading (not h1), semantic <article> landmark
 * ✅ AdSense-safe — NO overflow:hidden on card wrapper
 * ✅ Mobile-first — 44px touch targets, flex-wrap, responsive padding
 * ✅ Same fonts   — Bricolage Grotesque + DM Sans (matches ui-shell)
 * ✅ Zero logic changes — all props/API identical
 */

import React, {
  useState, useRef, useCallback, useEffect,
  DragEvent, ChangeEvent,
} from "react";
import {
  UploadCloud, FileText, FileImage, File as FileIcon,
  X, Loader2, CheckCircle2, Download, RefreshCw,
  Shield, Zap, Sparkles, GripVertical, ClipboardPaste, ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ProcessResult {
  downloadUrl?: string;
  fileName?: string;
  originalSize?: number;
  outputSize?: number;
  stats?: { label: string; value: string }[];
}

type AccentKey = "red"|"blue"|"emerald"|"violet"|"orange"|"rose"|"amber"|"cyan"|"indigo";

export interface PremiumToolCardProps {
  title: string;
  description: string;
  buttonText?: string;
  accept?: string;
  accentColor?: AccentKey;
  toolIcon?: React.ReactNode;
  multiple?: boolean;
  onProcess: (files: File | File[]) => Promise<ProcessResult | void>;
  children?: React.ReactNode;
  features?: [string, string, string];
}

// ─── Palette ──────────────────────────────────────────────────────────────────

const P: Record<AccentKey, Record<string, string>> = {
  red:     { hBg:"#fff5f5", hBorder:"#ffe4e6", pill:"#fff1f2", pillB:"#fecdd3", pillTxt:"#e11d48", zone:"hover:border-red-400",    zoneOn:"border-red-500 bg-red-50/60",    icoB:"#ffe4e6", icoT:"#e11d48", btnFrom:"#ef4444", btnTo:"#dc2626", prog:"#ef4444", shadow:"rgba(239,68,68,.25)"    },
  blue:    { hBg:"#f0f9ff", hBorder:"#bae6fd", pill:"#eff6ff", pillB:"#bfdbfe", pillTxt:"#2563eb", zone:"hover:border-blue-400",   zoneOn:"border-blue-500 bg-blue-50/60",   icoB:"#dbeafe", icoT:"#2563eb", btnFrom:"#3b82f6", btnTo:"#2563eb", prog:"#3b82f6", shadow:"rgba(59,130,246,.25)"   },
  emerald: { hBg:"#f0fdf4", hBorder:"#bbf7d0", pill:"#f0fdf4", pillB:"#bbf7d0", pillTxt:"#059669", zone:"hover:border-emerald-400",zoneOn:"border-emerald-500 bg-emerald-50/60",icoB:"#d1fae5",icoT:"#059669",btnFrom:"#10b981",btnTo:"#059669",prog:"#10b981",shadow:"rgba(16,185,129,.25)" },
  violet:  { hBg:"#f5f3ff", hBorder:"#ddd6fe", pill:"#f5f3ff", pillB:"#ddd6fe", pillTxt:"#7c3aed", zone:"hover:border-violet-400",zoneOn:"border-violet-500 bg-violet-50/60",icoB:"#ede9fe",icoT:"#7c3aed",btnFrom:"#8b5cf6",btnTo:"#7c3aed",prog:"#8b5cf6",shadow:"rgba(139,92,246,.25)" },
  orange:  { hBg:"#fff7ed", hBorder:"#fed7aa", pill:"#fff7ed", pillB:"#fed7aa", pillTxt:"#ea580c", zone:"hover:border-orange-400",zoneOn:"border-orange-500 bg-orange-50/60",icoB:"#ffedd5",icoT:"#ea580c",btnFrom:"#f97316",btnTo:"#ea580c",prog:"#f97316",shadow:"rgba(249,115,22,.25)" },
  rose:    { hBg:"#fff1f2", hBorder:"#fecdd3", pill:"#fff1f2", pillB:"#fecdd3", pillTxt:"#e11d48", zone:"hover:border-rose-400",  zoneOn:"border-rose-500 bg-rose-50/60",  icoB:"#ffe4e6",  icoT:"#e11d48",btnFrom:"#f43f5e",btnTo:"#e11d48",prog:"#f43f5e",shadow:"rgba(244,63,94,.25)"   },
  amber:   { hBg:"#fffbeb", hBorder:"#fde68a", pill:"#fffbeb", pillB:"#fde68a", pillTxt:"#d97706", zone:"hover:border-amber-400", zoneOn:"border-amber-500 bg-amber-50/60", icoB:"#fef3c7",  icoT:"#d97706",btnFrom:"#f59e0b",btnTo:"#d97706",prog:"#f59e0b",shadow:"rgba(245,158,11,.25)"  },
  cyan:    { hBg:"#ecfeff", hBorder:"#a5f3fc", pill:"#ecfeff", pillB:"#a5f3fc", pillTxt:"#0891b2", zone:"hover:border-cyan-400",  zoneOn:"border-cyan-500 bg-cyan-50/60",  icoB:"#cffafe",  icoT:"#0891b2",btnFrom:"#06b6d4",btnTo:"#0891b2",prog:"#06b6d4",shadow:"rgba(6,182,212,.25)"   },
  indigo:  { hBg:"#eef2ff", hBorder:"#c7d2fe", pill:"#eef2ff", pillB:"#c7d2fe", pillTxt:"#4f46e5", zone:"hover:border-indigo-400",zoneOn:"border-indigo-500 bg-indigo-50/60",icoB:"#e0e7ff",icoT:"#4f46e5",btnFrom:"#6366f1",btnTo:"#4f46e5",prog:"#6366f1",shadow:"rgba(99,102,241,.25)" },
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&display=swap');

  .ptc-root { font-family:'DM Sans',sans-serif; }
  .ptc-heading { font-family:'Bricolage Grotesque',sans-serif; }

  @keyframes ptcUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }
  @keyframes ptcSc   { from{opacity:0;transform:scale(.88)} to{opacity:1;transform:scale(1)} }
  @keyframes ptcSI   { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }
  @keyframes ptcCfy  { from{opacity:1;transform:translateY(0) translateX(0) rotate(0deg) scale(1)} to{opacity:0;transform:translateY(-150px) translateX(var(--tx)) rotate(var(--r)) scale(.3)} }
  @keyframes ptcPR   { 0%{transform:scale(1);opacity:.5} 100%{transform:scale(1.65);opacity:0} }
  @keyframes ptcCk   { 0%{transform:scale(0) rotate(-25deg);opacity:0} 70%{transform:scale(1.18) rotate(5deg)} 100%{transform:scale(1) rotate(0);opacity:1} }
  @keyframes ptcShim { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
  @keyframes ptcDot  { 0%,80%,100%{transform:scale(0);opacity:0} 40%{transform:scale(1);opacity:1} }

  .ptc-shimmer {
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.55) 50%,transparent);
    background-size:400px 100%;
    animation:ptcShim 1.5s infinite linear;
  }

  /* Mobile-friendly file list cards */
  @media (max-width: 480px) {
    .ptc-filelist-name { max-width: 140px; }
  }
`;

let _injected = false;
function injectStyles() {
  if (typeof document === "undefined" || _injected) return;
  if (document.getElementById("ptc-styles")) { _injected = true; return; }
  const el = document.createElement("style");
  el.id = "ptc-styles";
  el.textContent = STYLES;
  document.head.appendChild(el);
  _injected = true;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmtBytes = (b: number) =>
  b === 0 ? "0 B" : b < 1024 ? `${b} B` : b < 1048576 ? `${(b/1024).toFixed(1)} KB` : `${(b/1048576).toFixed(2)} MB`;

const fmtPct = (before: number, after: number) => {
  const s = ((before - after) / before) * 100;
  return s > 0 ? `-${s.toFixed(1)}%` : `+${Math.abs(s).toFixed(1)}%`;
};

const FileTypeIcon = ({ file, color }: { file: File; color: string }) =>
  file.type.startsWith("image/")
    ? <FileImage style={{ width:20,height:20,color }} />
    : file.type === "application/pdf"
    ? <FileText  style={{ width:20,height:20,color }} />
    : <FileIcon  style={{ width:20,height:20,color }} />;

async function genPreview(file: File): Promise<string | null> {
  if (!file.type.startsWith("image/")) return null;
  return new Promise(res => {
    const r = new FileReader();
    r.onload = e => res(e.target?.result as string ?? null);
    r.onerror = () => res(null);
    r.readAsDataURL(file);
  });
}

// ─── Confetti ─────────────────────────────────────────────────────────────────

function Confetti() {
  const COLS = ["#f59e0b","#10b981","#3b82f6","#f43f5e","#8b5cf6","#06b6d4","#f97316","#ec4899"];
  const pieces = Array.from({ length: 32 }, (_, i) => ({
    id: i, color: COLS[i % COLS.length],
    left: `${Math.random()*100}%`,
    delay: `${Math.random()*0.7}s`,
    size: `${6+Math.random()*8}px`,
    tx: `${(Math.random()-.5)*180}px`,
    rot: `${Math.random()*720}deg`,
    round: Math.random() > 0.5,
  }));
  return (
    <div style={{ pointerEvents:"none", position:"absolute", inset:0, overflow:"hidden", borderRadius:28, zIndex:10 }}>
      {pieces.map(p => (
        <span key={p.id} style={{
          position:"absolute", top:"40%", left:p.left,
          width:p.size, height:p.size, background:p.color,
          borderRadius: p.round?"50%":"3px",
          animation:`ptcCfy 1.1s ${p.delay} cubic-bezier(.2,.8,.4,1.3) both`,
          ["--tx" as string]:p.tx, ["--r" as string]:p.rot,
        }}/>
      ))}
    </div>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────

function StatCard({ label, value, hi=false, delay="0s" }: {
  label:string; value:string; hi?:boolean; delay?:string;
}) {
  return (
    <div style={{
      borderRadius:16,
      padding:"14px 16px",
      textAlign:"center",
      border: hi ? "1.5px solid #a5f3fc" : "1.5px solid #e8edf5",
      background: hi ? "linear-gradient(135deg,#ecfdf5,#f0fdf4)" : "#f8fafc",
      animation:`ptcSI .4s ${delay} ease both`,
      opacity:0,
    }}>
      <p style={{
        fontSize:20,
        fontWeight:800,
        letterSpacing:"-0.03em",
        color: hi ? "#059669" : "#0f172a",
        fontFamily:"'Bricolage Grotesque',sans-serif",
        lineHeight:1.1,
      }}>{value}</p>
      <p style={{ fontSize:11, color:"#94a3b8", fontWeight:600, marginTop:3, textTransform:"uppercase", letterSpacing:"0.08em" }}>{label}</p>
    </div>
  );
}

// ─── Progress Steps ───────────────────────────────────────────────────────────

const PROGRESS_STEPS = [
  { pct: 12, label: "Reading file…" },
  { pct: 30, label: "Analysing content…" },
  { pct: 55, label: "Processing…" },
  { pct: 80, label: "Almost there…" },
];

// ─── Main Component ───────────────────────────────────────────────────────────

interface FileEntry { file: File; id: string; preview: string | null; }

export default function PremiumToolCard({
  title,
  description,
  buttonText = "Process File",
  accept = "*/*",
  accentColor = "blue",
  toolIcon,
  multiple = false,
  onProcess,
  children,
  features = ["Secure & Private", "Lightning Fast", "100% Free"],
}: PremiumToolCardProps) {

  if (typeof window !== "undefined") injectStyles();

  const c = P[accentColor] ?? P.blue;

  const [entries, setEntries]           = useState<FileEntry[]>([]);
  const [isDragging, setIsDragging]     = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress]         = useState(0);
  const [progLabel, setProgLabel]       = useState("Preparing…");
  const [result, setResult]             = useState<ProcessResult | null>(null);
  const [error, setError]               = useState<string | null>(null);
  const [confetti, setConfetti]         = useState(false);
  const [pasteHint, setPasteHint]       = useState(false);
  const [dragSrc, setDragSrc]           = useState<number | null>(null);
  const [dragOver, setDragOver]         = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // Clipboard paste
  useEffect(() => {
    const onPaste = async (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.items ?? [])
        .filter(i => i.kind === "file")
        .map(i => i.getAsFile())
        .filter(Boolean) as File[];
      if (!files.length) return;
      await addFiles(files);
      setPasteHint(true);
      setTimeout(() => setPasteHint(false), 2200);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []); // eslint-disable-line

  const addFiles = useCallback(async (incoming: File[]) => {
    const toAdd = multiple ? incoming : incoming.slice(0, 1);
    const next: FileEntry[] = await Promise.all(
      toAdd.map(async f => ({ file:f, id:`${f.name}-${f.size}-${Math.random()}`, preview: await genPreview(f) }))
    );
    setEntries(prev => {
      const merged = multiple ? [...prev, ...next] : next;
      const seen = new Set<string>();
      return merged.filter(e => { const k = `${e.file.name}-${e.file.size}`; return seen.has(k) ? false : (seen.add(k), true); });
    });
    setResult(null); setError(null); setProgress(0);
  }, [multiple]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(Array.from(e.target.files));
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files) addFiles(Array.from(e.dataTransfer.files));
  };

  const onRDragStart = (i: number) => setDragSrc(i);
  const onRDragEnter = (i: number) => setDragOver(i);
  const onRDragEnd   = () => {
    if (dragSrc !== null && dragOver !== null && dragSrc !== dragOver) {
      setEntries(prev => {
        const a = [...prev]; const [m] = a.splice(dragSrc, 1); a.splice(dragOver, 0, m); return a;
      });
    }
    setDragSrc(null); setDragOver(null);
  };

  const handleProcess = async () => {
    if (!entries.length) return;
    setIsProcessing(true); setProgress(0); setError(null); setResult(null);
    let step = 0;
    const tick = setInterval(() => {
      if (step < PROGRESS_STEPS.length) {
        setProgress(PROGRESS_STEPS[step].pct);
        setProgLabel(PROGRESS_STEPS[step].label);
        step++;
      }
    }, 650);
    try {
      const res = await onProcess(multiple ? entries.map(e => e.file) : entries[0].file);
      clearInterval(tick);
      setProgress(100); setProgLabel("Complete!");
      setResult(res ?? {}); setConfetti(true);
      setTimeout(() => setConfetti(false), 2400);
    } catch (err: unknown) {
      clearInterval(tick); setProgress(0);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setEntries([]); setResult(null); setError(null);
    setProgress(0); setProgLabel("Preparing…");
  };

  const totalSize = entries.reduce((s, e) => s + e.file.size, 0);

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="ptc-root" style={{ width:"100%", maxWidth:720, margin:"0 auto", animation:"ptcUp .42s cubic-bezier(.22,1,.36,1) both" }}>

      {/* ── CARD ──
          ✅ AdSense-safe: NO overflow:hidden
          ✅ SEO-safe: <article> semantic landmark               */}
      <article style={{
        background:"#fff",
        borderRadius:28,
        border:"1.5px solid #e8edf5",
        boxShadow:"0 1px 2px rgba(15,23,42,.04),0 4px 16px rgba(15,23,42,.07),0 20px 48px rgba(15,23,42,.07)",
        position:"relative",
      }}>

        {/* Decorative top gradient line */}
        <div style={{
          position:"absolute", top:0, left:32, right:32, height:1, borderRadius:1,
          background:`linear-gradient(90deg,transparent,${c.btnFrom}55 30%,${c.btnTo}55 70%,transparent)`,
        }}/>

        {/* ── HEADER ── */}
        <header style={{
          background: c.hBg,
          borderBottom: `1.5px solid ${c.hBorder}`,
          borderRadius:"26px 26px 0 0",
          padding:"24px 28px 20px",
        }}>
          <div style={{ display:"flex", alignItems:"flex-start", gap:14, flexWrap:"wrap" }}>
            {toolIcon && (
              <div style={{
                padding:10, borderRadius:14,
                background: c.icoB, color: c.icoT, flexShrink:0,
                display:"flex", alignItems:"center",
              }}>{toolIcon}</div>
            )}
            <div style={{ flex:1, minWidth:0 }}>
              {/* ✅ SEO: h2 — correct under a page h1 */}
              <h2 className="ptc-heading" style={{
                fontSize:18, fontWeight:800, color:"#0f172a",
                letterSpacing:"-0.02em", lineHeight:1.25,
                margin:0, wordBreak:"break-word",
              }}>{title}</h2>
              <p style={{ fontSize:13, color:"#64748b", marginTop:4, lineHeight:1.5 }}>{description}</p>
            </div>
          </div>

          {/* Feature pills */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:14 }}>
            {([
              { icon:<Shield style={{width:11,height:11}}/>, label: features[0] },
              { icon:<Zap    style={{width:11,height:11}}/>, label: features[1] },
              { icon:<Sparkles style={{width:11,height:11}}/>, label: features[2] },
            ]).map((f, i) => (
              <span key={i} style={{
                display:"inline-flex", alignItems:"center", gap:5,
                padding:"4px 10px", borderRadius:999,
                background: c.pill, border:`1.5px solid ${c.pillB}`,
                color: c.pillTxt, fontSize:11, fontWeight:700,
                letterSpacing:"0.04em",
              }}>
                {f.icon}{f.label}
              </span>
            ))}
          </div>
        </header>

        {/* ── BODY ── */}
        <div style={{ padding:"24px 28px 28px" }}>

          {/* SUCCESS SCREEN */}
          {result !== null ? (
            <div style={{ position:"relative", animation:"ptcSc .42s cubic-bezier(.34,1.4,.64,1) both" }}>
              {confetti && <Confetti />}

              {/* Check icon */}
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", paddingTop:24, paddingBottom:16, textAlign:"center" }}>
                <div style={{ position:"relative", marginBottom:24 }}>
                  <span style={{ position:"absolute", inset:0, borderRadius:"50%", background:"#d1fae5", animation:"ptcPR 1s ease-out infinite" }}/>
                  <span style={{ position:"absolute", inset:0, borderRadius:"50%", background:"#a7f3d0", animation:"ptcPR 1s .35s ease-out infinite" }}/>
                  <div style={{
                    position:"relative", width:80, height:80, borderRadius:"50%",
                    background:"linear-gradient(135deg,#10b981,#059669)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    boxShadow:"0 8px 24px rgba(16,185,129,.3)",
                  }}>
                    <CheckCircle2 style={{ width:36,height:36,color:"#fff", animation:"ptcCk .5s .12s cubic-bezier(.34,1.5,.64,1) both" }}/>
                  </div>
                </div>
                <h3 className="ptc-heading" style={{ fontSize:24, fontWeight:800, color:"#0f172a", letterSpacing:"-0.02em", margin:0 }}>Done! 🎉</h3>
                <p style={{ color:"#94a3b8", fontSize:13, marginTop:6 }}>Your file was processed successfully.</p>
              </div>

              {/* Stats grid */}
              {(result.originalSize !== undefined || result.outputSize !== undefined || result.stats?.length) && (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))", gap:10, margin:"20px 0" }}>
                  {result.originalSize !== undefined && <StatCard label="Original" value={fmtBytes(result.originalSize)} delay="0s"/>}
                  {result.outputSize   !== undefined && <StatCard label="Output"   value={fmtBytes(result.outputSize)}   delay=".07s"/>}
                  {result.originalSize !== undefined && result.outputSize !== undefined && (
                    <StatCard label="Saved" value={fmtPct(result.originalSize, result.outputSize)} hi delay=".14s"/>
                  )}
                  {result.stats?.map((s, i) => <StatCard key={s.label} label={s.label} value={s.value} delay={`${(i+3)*.07}s`}/>)}
                </div>
              )}

              {/* Action buttons — stack on mobile */}
              <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:8 }}>
                {result.downloadUrl && (
                  <a href={result.downloadUrl} download={result.fileName ?? "output"} style={{
                    display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                    padding:"14px 20px", borderRadius:16, fontWeight:800, fontSize:15,
                    fontFamily:"'Bricolage Grotesque',sans-serif",
                    color:"#fff", textDecoration:"none", letterSpacing:"-0.01em",
                    background:`linear-gradient(135deg,${c.btnFrom},${c.btnTo})`,
                    boxShadow:`0 4px 16px ${c.shadow}`,
                    transition:"transform .15s, box-shadow .15s",
                    minHeight:48,
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform="translateY(-1px)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow=`0 8px 24px ${c.shadow}`; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform="none"; (e.currentTarget as HTMLAnchorElement).style.boxShadow=`0 4px 16px ${c.shadow}`; }}
                  >
                    <Download style={{width:18,height:18}}/> Download File
                  </a>
                )}
                <button onClick={reset} style={{
                  display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  padding:"13px 20px", borderRadius:16, fontWeight:700, fontSize:14,
                  fontFamily:"'DM Sans',sans-serif", cursor:"pointer",
                  color:"#475569", background:"#f1f5f9", border:"1.5px solid #e2e8f0",
                  transition:"all .15s", minHeight:48,
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background="#e8edf5"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background="#f1f5f9"; }}
                >
                  <RefreshCw style={{width:15,height:15}}/> Process Another File
                </button>
              </div>
            </div>

          ) : (
            <>
              {/* ERROR */}
              {error && (
                <div style={{
                  display:"flex", alignItems:"flex-start", gap:10,
                  padding:"12px 16px", borderRadius:14,
                  background:"#fff5f5", border:"1.5px solid #fecaca",
                  color:"#dc2626", fontSize:13, fontWeight:500,
                  marginBottom:16, animation:"ptcUp .3s ease both",
                }}>
                  <X style={{width:15,height:15,marginTop:2,flexShrink:0,color:"#f87171"}}/>
                  {error}
                </div>
              )}

              {/* PASTE TOAST */}
              {pasteHint && (
                <div style={{
                  display:"flex", alignItems:"center", gap:8, width:"fit-content",
                  margin:"0 auto 12px", padding:"8px 14px", borderRadius:999,
                  background:"#0f172a", color:"#fff", fontSize:12, fontWeight:600,
                  animation:"ptcUp .25s ease both",
                }}>
                  <ClipboardPaste style={{width:13,height:13}}/> Pasted from clipboard!
                </div>
              )}

              {/* DROP ZONE */}
              {entries.length === 0 ? (
                <div
                  onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setIsDragging(false); }}
                  onDrop={handleDrop}
                  onClick={() => inputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  aria-label={`Upload file — ${title}`}
                  onKeyDown={e => e.key === "Enter" && inputRef.current?.click()}
                  style={{
                    position:"relative",
                    display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                    padding:"48px 20px",
                    borderRadius:20,
                    border: isDragging ? `2px solid ${c.btnFrom}` : "2px dashed #cbd5e1",
                    background: isDragging ? c.hBg : "#fafbfd",
                    cursor:"pointer",
                    transition:"all .2s",
                    WebkitTapHighlightColor:"transparent",
                  }}
                >
                  {/* Dot grid */}
                  <div style={{
                    position:"absolute", inset:0, borderRadius:20, opacity:.25,
                    backgroundImage:"radial-gradient(circle,#94a3b8 1px,transparent 1px)",
                    backgroundSize:"20px 20px", pointerEvents:"none",
                  }}/>

                  {/* Upload icon */}
                  <div style={{
                    position:"relative", padding:16, borderRadius:20, marginBottom:14,
                    background:"#fff", boxShadow:"0 2px 8px rgba(15,23,42,.08)",
                    color: isDragging ? c.icoT : "#94a3b8",
                    transition:"color .2s",
                  }}>
                    <UploadCloud style={{width:36,height:36}} strokeWidth={1.5}/>
                  </div>

                  <p style={{
                    position:"relative", fontSize:15, fontWeight:700, color:"#334155",
                    fontFamily:"'Bricolage Grotesque',sans-serif",
                  }}>
                    {isDragging ? "Release to upload" : "Drop your file here"}
                  </p>
                  <p style={{ position:"relative", fontSize:13, color:"#94a3b8", marginTop:4 }}>
                    or{" "}
                    <span style={{ color:c.pillTxt, fontWeight:700, textDecoration:"underline", textUnderlineOffset:2 }}>browse</span>
                    {" · "}
                    <span style={{ color:c.pillTxt, fontWeight:700 }}>Ctrl+V</span> to paste
                  </p>

                  {accept !== "*/*" && (
                    <p style={{
                      position:"relative", marginTop:14,
                      padding:"5px 12px", borderRadius:999,
                      background:"#fff", border:"1.5px solid #e2e8f0",
                      fontSize:11, color:"#94a3b8", fontWeight:600,
                      boxShadow:"0 1px 3px rgba(15,23,42,.06)",
                    }}>
                      {accept.replace(/,/g, "  ·  ")}
                    </p>
                  )}

                  <input ref={inputRef} type="file" onChange={handleChange} accept={accept} multiple={multiple}
                    style={{ display:"none" }} aria-label={`Choose file for ${title}`}/>
                </div>

              ) : (
                /* FILE LIST */
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {entries.map((entry, idx) => (
                    <div key={entry.id}
                      draggable={multiple}
                      onDragStart={() => onRDragStart(idx)}
                      onDragEnter={() => onRDragEnter(idx)}
                      onDragEnd={onRDragEnd}
                      onDragOver={e => e.preventDefault()}
                      style={{
                        display:"flex", alignItems:"center", gap:12,
                        padding:"12px 14px", borderRadius:16,
                        border:`1.5px solid ${c.hBorder}`,
                        background: c.hBg,
                        animation:`ptcUp .3s ${idx*.06}s ease both`, opacity:0,
                        transform: dragOver === idx && dragSrc !== idx ? "scale(1.02)" : "none",
                        transition:"transform .15s, box-shadow .15s",
                        boxShadow: dragOver === idx && dragSrc !== idx ? "0 4px 16px rgba(15,23,42,.1)" : "none",
                      }}
                    >
                      {multiple && (
                        <GripVertical style={{ width:15,height:15,color:"#cbd5e1",flexShrink:0,cursor:"grab" }}/>
                      )}

                      {/* Thumbnail / icon */}
                      <div style={{
                        flexShrink:0, width:44, height:44, borderRadius:12,
                        overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center",
                        background: c.icoB, border:"1.5px solid rgba(255,255,255,.8)",
                        boxShadow:"0 1px 4px rgba(15,23,42,.08)",
                      }}>
                        {entry.preview
                          ? <img src={entry.preview} alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }}/>
                          : <FileTypeIcon file={entry.file} color={c.icoT}/>
                        }
                      </div>

                      {/* File info */}
                      <div style={{ flex:1, minWidth:0 }}>
                        <p className="ptc-filelist-name" style={{
                          fontSize:13, fontWeight:700, color:"#0f172a",
                          overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
                          fontFamily:"'Bricolage Grotesque',sans-serif",
                        }}>{entry.file.name}</p>
                        <p style={{ fontSize:11, color:"#94a3b8", marginTop:2 }}>{fmtBytes(entry.file.size)}</p>
                      </div>

                      {/* Remove */}
                      {!isProcessing && (
                        <button
                          onClick={() => setEntries(p => p.filter(e => e.id !== entry.id))}
                          aria-label="Remove file"
                          style={{
                            padding:8, borderRadius:10, border:"none", cursor:"pointer",
                            background:"transparent", color:"#cbd5e1",
                            display:"flex", alignItems:"center", justifyContent:"center",
                            flexShrink:0, transition:"all .15s", minWidth:36, minHeight:36,
                          }}
                          onMouseEnter={e => { const b=e.currentTarget as HTMLButtonElement; b.style.color="#ef4444"; b.style.background="#fff5f5"; }}
                          onMouseLeave={e => { const b=e.currentTarget as HTMLButtonElement; b.style.color="#cbd5e1"; b.style.background="transparent"; }}
                        >
                          <X style={{width:15,height:15}}/>
                        </button>
                      )}
                    </div>
                  ))}

                  {/* File count + add more */}
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"2px 4px", flexWrap:"wrap", gap:6 }}>
                    <p style={{ fontSize:12, color:"#94a3b8", fontWeight:500 }}>
                      {entries.length} file{entries.length > 1 ? "s" : ""} · {fmtBytes(totalSize)}
                    </p>
                    {multiple && !isProcessing && (
                      <button onClick={() => inputRef.current?.click()} style={{
                        fontSize:12, fontWeight:700, color:c.pillTxt,
                        background:"none", border:"none", cursor:"pointer",
                        padding:"4px 8px", borderRadius:8,
                        WebkitTapHighlightColor:"transparent",
                      }}>
                        + Add more files
                      </button>
                    )}
                  </div>

                  <input ref={inputRef} type="file" onChange={handleChange} accept={accept} multiple={multiple}
                    style={{ display:"none" }} aria-label={`Add more files for ${title}`}/>
                </div>
              )}

              {/* OPTIONS (children) */}
              {entries.length > 0 && children && (
                <div style={{
                  marginTop:16, borderRadius:16,
                  border:"1.5px solid #e8edf5", background:"#f8fafc",
                  padding:"16px 18px",
                }}>
                  <p style={{
                    fontSize:10, fontWeight:800, letterSpacing:"0.12em",
                    textTransform:"uppercase", color:"#94a3b8",
                    fontFamily:"'Bricolage Grotesque',sans-serif",
                    marginBottom:12,
                  }}>Options</p>
                  {children}
                </div>
              )}

              {/* PROGRESS BAR */}
              {isProcessing && (
                <div style={{ marginTop:16, animation:"ptcUp .25s ease both" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, fontWeight:600, color:"#64748b", marginBottom:6, flexWrap:"wrap", gap:4 }}>
                    <span>{progLabel}</span>
                    <span style={{ color:c.btnFrom }}>{Math.round(progress)}%</span>
                  </div>
                  <div style={{ height:6, width:"100%", background:"#f1f5f9", borderRadius:999, overflow:"hidden" }}>
                    <div style={{
                      height:"100%", borderRadius:999, position:"relative", overflow:"hidden",
                      background:`linear-gradient(90deg,${c.btnFrom},${c.btnTo})`,
                      width:`${progress}%`, transition:"width .5s ease",
                    }}>
                      <div className="ptc-shimmer" style={{ position:"absolute", inset:0 }}/>
                    </div>
                  </div>
                </div>
              )}

              {/* PROCESS BUTTON */}
              {entries.length > 0 && (
                <button
                  onClick={handleProcess}
                  disabled={isProcessing}
                  aria-label={isProcessing ? "Processing…" : buttonText}
                  style={{
                    width:"100%", marginTop:16,
                    display:"flex", alignItems:"center", justifyContent:"center", gap:10,
                    padding:"15px 20px", borderRadius:16,
                    fontSize:15, fontWeight:800, letterSpacing:"-0.01em",
                    fontFamily:"'Bricolage Grotesque',sans-serif",
                    color:"#fff", border:"none", cursor: isProcessing ? "not-allowed" : "pointer",
                    background:`linear-gradient(135deg,${c.btnFrom},${c.btnTo})`,
                    boxShadow:`0 4px 16px ${c.shadow}`,
                    opacity: isProcessing ? .7 : 1,
                    transition:"transform .15s, box-shadow .15s, opacity .15s",
                    minHeight:52,
                    WebkitTapHighlightColor:"transparent",
                  }}
                  onMouseEnter={e => { if(!isProcessing){ const b=e.currentTarget as HTMLButtonElement; b.style.transform="translateY(-1px)"; b.style.boxShadow=`0 8px 24px ${c.shadow}`; }}}
                  onMouseLeave={e => { const b=e.currentTarget as HTMLButtonElement; b.style.transform="none"; b.style.boxShadow=`0 4px 16px ${c.shadow}`; }}
                  onMouseDown={e => { if(!isProcessing)(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"; }}
                  onMouseUp={e => { if(!isProcessing)(e.currentTarget as HTMLButtonElement).style.transform="none"; }}
                >
                  {isProcessing
                    ? <Loader2 style={{width:18,height:18,animation:"spin 1s linear infinite"}}/>
                    : <ArrowRight style={{width:18,height:18}}/>
                  }
                  {isProcessing ? "Processing…" : buttonText}
                </button>
              )}
            </>
          )}
        </div>
      </article>

      {/* Trust bar — AdSense-safe: outside card, no overlap */}
      <p style={{
        textAlign:"center", fontSize:11, color:"#94a3b8",
        marginTop:12, display:"flex", alignItems:"center",
        justifyContent:"center", gap:6, flexWrap:"wrap",
        padding:"0 16px", lineHeight:1.6,
        fontFamily:"'DM Sans',sans-serif",
      }}>
        <Shield style={{width:11,height:11,color:"#cbd5e1",flexShrink:0}}/>
        Files are processed privately and never stored on our servers.
      </p>

      {/* Spinner keyframe — injected inline for zero-dependency */}
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}