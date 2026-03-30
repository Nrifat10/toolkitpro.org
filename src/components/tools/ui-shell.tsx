"use client";

/**
 * ui-shell.tsx — Premium Edition
 * ✅ Creative & client-friendly design
 * ✅ SEO-safe semantic HTML (proper heading hierarchy)
 * ✅ Mobile-first responsive
 * ✅ AdSense-safe (no overflow:hidden on containers, clean z-index)
 * ✅ Zero breaking changes — same API
 */

import { ReactNode } from "react";

// ─── Global styles injected once ─────────────────────────────────────────────

const SHELL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@300;400;500;600&display=swap');

  .tsp-root * { box-sizing: border-box; }
  .tsp-root { font-family: 'DM Sans', sans-serif; }
  .tsp-heading { font-family: 'Bricolage Grotesque', sans-serif; }

  /* Input base — applied globally inside .tsp-field */
  .tsp-field input:not([type=checkbox]):not([type=radio]):not([type=range]),
  .tsp-field textarea,
  .tsp-field select {
    width: 100%;
    background: #f8fafc;
    border: 1.5px solid #e2e8f0;
    border-radius: 14px;
    padding: 10px 14px;
    font-size: 14px;
    font-weight: 500;
    color: #0f172a;
    font-family: 'DM Sans', sans-serif;
    transition: border-color .18s, box-shadow .18s, background .18s;
    outline: none;
    -webkit-appearance: none;
    appearance: none;
  }
  .tsp-field input:not([type=checkbox]):not([type=radio]):not([type=range]):focus,
  .tsp-field textarea:focus,
  .tsp-field select:focus {
    border-color: #6366f1;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(99,102,241,.12);
  }
  .tsp-field input[type=range] {
    width: 100%;
    accent-color: #6366f1;
    cursor: pointer;
  }
  .tsp-field select {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 36px;
  }
  .tsp-field textarea { resize: vertical; min-height: 80px; line-height: 1.6; }
  .tsp-field input[type=checkbox],
  .tsp-field input[type=radio] { accent-color: #6366f1; width: 16px; height: 16px; cursor: pointer; }

  /* Card shine on hover */
  @keyframes tsp-up { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:none } }
  .tsp-card { animation: tsp-up .38s cubic-bezier(.22,1,.36,1) both; }

  /* Dot grid pattern */
  .tsp-dots {
    background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
    background-size: 20px 20px;
  }

  /* Result pill */
  .tsp-result {
    background: linear-gradient(135deg, #f0f9ff 0%, #faf5ff 100%);
    border: 1.5px solid #e0e7ff;
    border-radius: 16px;
    padding: 16px 20px;
    margin-top: 16px;
  }

  /* Responsive grid helpers used across tool forms */
  @media (max-width: 640px) {
    .tsp-grid-2, .tsp-grid-3 { grid-template-columns: 1fr !important; }
  }
`;

let stylesInjected = false;
function injectStyles() {
  if (typeof document === "undefined" || stylesInjected) return;
  const existing = document.getElementById("tsp-shell-styles");
  if (existing) { stylesInjected = true; return; }
  const el = document.createElement("style");
  el.id = "tsp-shell-styles";
  el.textContent = SHELL_STYLES;
  document.head.appendChild(el);
  stylesInjected = true;
}

// ─── ToolSurface ──────────────────────────────────────────────────────────────
/**
 * SEO note: renders an <article> with an <h2> heading.
 * If you embed this inside a page that has an <h1>, this is correct hierarchy.
 */
export function ToolSurface({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  if (typeof window !== "undefined") injectStyles();

  return (
    <div className="tsp-root w-full">
      <article
        className="tsp-card relative bg-white rounded-[28px] overflow-visible"
        style={{
          border: "1.5px solid #e8edf5",
          boxShadow:
            "0 1px 2px rgba(15,23,42,.04), 0 4px 12px rgba(15,23,42,.06), 0 16px 40px rgba(15,23,42,.06)",
        }}
      >
        {/* Decorative top bar */}
        <div
          className="absolute top-0 left-8 right-8 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(99,102,241,.35) 30%, rgba(168,85,247,.35) 70%, transparent)",
          }}
        />

        {/* Header */}
        {title ? (
          <header className="px-6 pt-6 pb-0 sm:px-8 sm:pt-7">
            <div className="flex items-start gap-3.5 pb-5 border-b border-slate-100">
              {/* Accent mark */}
              <div
                className="mt-0.5 shrink-0 w-[3px] h-6 rounded-full"
                style={{
                  background: "linear-gradient(180deg, #6366f1 0%, #a855f7 100%)",
                }}
              />
              {/* SEO: h2 for tool title — correct under a page h1 */}
              <h2
                className="tsp-heading text-[17px] font-bold text-slate-900 leading-snug tracking-[-0.02em]"
              >
                {title}
              </h2>
            </div>
          </header>
        ) : null}

        {/* Body */}
        <div className="px-6 py-6 sm:px-8 sm:py-7 space-y-5">
          {children}
        </div>

        {/* Subtle bottom-right decoration */}
        <div
          className="pointer-events-none absolute bottom-0 right-0 w-32 h-32 rounded-br-[28px] opacity-[0.035] tsp-dots"
        />
      </article>

      {/* Trust bar — good for user trust & AdSense policy compliance */}
      <p
        className="mt-3 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5 flex-wrap"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-slate-300">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        Processed entirely in your browser · Never uploaded · Always private
      </p>
    </div>
  );
}

// ─── PrimaryButton ────────────────────────────────────────────────────────────

export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "11px 22px",
        borderRadius: "14px",
        fontSize: "14px",
        fontWeight: 700,
        fontFamily: "'Bricolage Grotesque', sans-serif",
        letterSpacing: "-0.01em",
        color: "#fff",
        background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
        boxShadow: "0 2px 8px rgba(99,102,241,.28), 0 1px 2px rgba(99,102,241,.2)",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        transition: "transform .15s, box-shadow .15s, opacity .15s",
        // Mobile: full-width friendly, min touch target
        minHeight: "44px",
        WebkitTapHighlightColor: "transparent",
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px) scale(1.015)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 20px rgba(99,102,241,.36), 0 2px 6px rgba(99,102,241,.2)";
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.transform = "none";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 8px rgba(99,102,241,.28), 0 1px 2px rgba(99,102,241,.2)";
      }}
      onMouseDown={(e) => {
        if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.975)";
      }}
      onMouseUp={(e) => {
        if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = "none";
      }}
    >
      {children}
    </button>
  );
}

// ─── GhostButton ──────────────────────────────────────────────────────────────

export function GhostButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "11px 20px",
        borderRadius: "14px",
        fontSize: "14px",
        fontWeight: 600,
        fontFamily: "'DM Sans', sans-serif",
        color: "#475569",
        background: "#f8fafc",
        border: "1.5px solid #e2e8f0",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        transition: "all .15s",
        minHeight: "44px",
        WebkitTapHighlightColor: "transparent",
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          const b = e.currentTarget as HTMLButtonElement;
          b.style.background = "#fff";
          b.style.borderColor = "#c7d2fe";
          b.style.color = "#4f46e5";
          b.style.boxShadow = "0 2px 8px rgba(99,102,241,.1)";
        }
      }}
      onMouseLeave={(e) => {
        const b = e.currentTarget as HTMLButtonElement;
        b.style.background = "#f8fafc";
        b.style.borderColor = "#e2e8f0";
        b.style.color = "#475569";
        b.style.boxShadow = "none";
      }}
    >
      {children}
    </button>
  );
}

// ─── Field ────────────────────────────────────────────────────────────────────
/**
 * SEO note: uses <label> which correctly associates label text with its input.
 * Screen-reader and Google-friendly.
 */
export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  if (typeof window !== "undefined") injectStyles();

  return (
    <label
      className="tsp-field block"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <span
        style={{
          display: "block",
          marginBottom: "6px",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#94a3b8",
          fontFamily: "'Bricolage Grotesque', sans-serif",
        }}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

// ─── ResultBadge — bonus helper for showing computed results ──────────────────
/**
 * Drop-in for showing calculator results inside ToolSurface.
 * Usage: <ResultBadge label="Monthly payment" value="$1,234.56" highlight />
 */
export function ResultBadge({
  label,
  value,
  highlight = false,
  subtext,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  subtext?: string;
}) {
  return (
    <div
      className="tsp-result"
      style={
        highlight
          ? {
              background: "linear-gradient(135deg, #eef2ff 0%, #faf5ff 100%)",
              border: "1.5px solid #c7d2fe",
              borderRadius: "16px",
              padding: "16px 20px",
              marginTop: "16px",
            }
          : {
              background: "#f8fafc",
              border: "1.5px solid #e8edf5",
              borderRadius: "16px",
              padding: "16px 20px",
              marginTop: "16px",
            }
      }
    >
      <p
        style={{
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: highlight ? "#6366f1" : "#94a3b8",
          fontFamily: "'Bricolage Grotesque', sans-serif",
          marginBottom: "4px",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: "26px",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: highlight ? "#4f46e5" : "#0f172a",
          fontFamily: "'Bricolage Grotesque', sans-serif",
          lineHeight: 1.1,
        }}
      >
        {value}
      </p>
      {subtext && (
        <p
          style={{
            fontSize: "12px",
            color: "#94a3b8",
            marginTop: "4px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}