"use client";

import type { ToolFAQ } from "@/lib/types";
import { useId, useState } from "react";

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FaqItem({ item, index }: { item: ToolFAQ; index: number }) {
  const [open, setOpen] = useState(false);
  const baseId = useId();
  const panelId = `${baseId}-panel-${index}`;
  const buttonId = `${baseId}-button-${index}`;

  return (
    <div className="border-b border-slate-200/90 last:border-b-0">
      <h3 className="text-base font-semibold text-slate-900">
        <button
          id={buttonId}
          type="button"
          className="group flex w-full min-h-[3rem] items-start justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-slate-50/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 sm:min-h-[3.25rem] sm:px-5 sm:py-4"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="flex-1 pr-2 leading-snug">{item.q}</span>
          <span
            className={`mt-0.5 shrink-0 rounded-lg text-slate-500 transition-transform duration-300 ease-out motion-reduce:transition-none ${
              open ? "rotate-180 text-violet-600" : ""
            }`}
            aria-hidden="true"
          >
            <ChevronDown className="h-5 w-5" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="border-t border-slate-100 px-4 pb-4 pt-2 text-sm leading-relaxed text-slate-700 sm:px-5 sm:text-base"
            aria-hidden={open ? undefined : true}
          >
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Accessible FAQ accordion: independent items (multiple can be open).
 * Answers use smooth height animation via CSS grid; chevron rotates when expanded.
 */
export function ToolFaqAccordion({ items }: { items: ToolFAQ[] }) {
  if (items.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {items.map((item, index) => (
        <FaqItem key={`${item.q}-${index}`} item={item} index={index} />
      ))}
    </div>
  );
}
