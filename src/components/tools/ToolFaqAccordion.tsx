"use client";

import type { ToolFAQ } from "@/lib/types";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

function FaqItem({ item, index }: { item: ToolFAQ; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const baseId = useId();
  const panelId = `${baseId}-panel-${index}`;
  const buttonId = `${baseId}-button-${index}`;

  return (
    <div className="border-b border-stone-200/80 last:border-b-0">
      <h3 className="text-[15px] font-semibold text-stone-900">
        <button
          id={buttonId}
          type="button"
          className="group flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="flex-1 leading-snug">{item.q}</span>
          <ChevronDown
            className={`mt-0.5 h-4.5 w-4.5 shrink-0 text-stone-400 transition-transform duration-200 ${
              open ? "rotate-180 text-blue-600" : "group-hover:text-stone-700"
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="grid transition-[grid-template-rows] duration-200 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="px-5 pb-4 pt-0.5 text-sm leading-relaxed text-stone-600"
            aria-hidden={open ? undefined : true}
          >
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToolFaqAccordion({ items }: { items: ToolFAQ[] }) {
  if (items.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-subtle">
      {items.map((item, index) => (
        <FaqItem key={`${item.q}-${index}`} item={item} index={index} />
      ))}
    </div>
  );
}
