import React from "react";

export default function Logo() {
  return (
    <div className="inline-flex items-center gap-2.5 group" aria-label="ToolkitPro">
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-white shadow-subtle transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4.5 w-4.5"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" fill="currentColor" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" fill="#3B82F6" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" opacity="0.55" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" />
        </svg>
      </div>
      <div className="flex items-baseline gap-0.5">
        <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-stone-950">
          Toolkit
        </span>
        <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-blue-600">
          Pro
        </span>
      </div>
    </div>
  );
}