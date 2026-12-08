"use client";

import { ReactNode, useState } from "react";
import { Check, Copy, ShieldCheck } from "lucide-react";

export function ToolSurface({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="tsp-root w-full">
      <div className="relative rounded-2xl border border-stone-200/90 bg-white shadow-card">
        {title ? (
          <div className="flex items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-7">
            <h2 className="font-display text-[15px] font-bold tracking-[-0.015em] text-stone-900">
              {title}
            </h2>
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              Local browser mode
            </span>
          </div>
        ) : null}

        <div className="space-y-4 px-5 py-5 sm:px-7 sm:py-6">{children}</div>
      </div>

      <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-stone-500">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
        Runs locally in your browser · No file uploads · Private by design
      </p>
    </div>
  );
}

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
      className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white shadow-subtle transition hover:bg-stone-800 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  disabled,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-950 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function CopyButton({
  text,
  label = "Copy",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      disabled={!text}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-950 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="tsp-field block">
      <span className="mb-1.5 block text-xs font-semibold tracking-wide text-stone-600">
        {label}
      </span>
      {children}
    </label>
  );
}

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
      className={`mt-4 rounded-xl border p-4 ${
        highlight
          ? "border-blue-200 bg-blue-50/60"
          : "border-stone-200 bg-stone-50/80"
      }`}
    >
      <p
        className={`text-[11px] font-semibold uppercase tracking-wider ${
          highlight ? "text-blue-700" : "text-stone-500"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-1 font-display text-2xl font-extrabold tracking-tight tabular-nums ${
          highlight ? "text-blue-900" : "text-stone-950"
        }`}
      >
        {value}
      </p>
      {subtext ? <p className="mt-1 text-xs text-stone-600">{subtext}</p> : null}
    </div>
  );
}