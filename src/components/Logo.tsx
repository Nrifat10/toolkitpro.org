import React from "react";

export default function Logo() {
  return (
    <div className="inline-flex items-center gap-2 group" aria-label="ToolkitPro">
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-white shadow-subtle transition-transform duration-150 group-hover:scale-[1.03]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" fill="currentColor" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" fill="#E5322D" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" opacity="0.55" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" />
        </svg>
      </div>
      <div className="flex items-baseline">
        <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-stone-950">
          Toolkit
        </span>
        <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-[#E5322D]">
          Pro
        </span>
      </div>
    </div>
  );
}