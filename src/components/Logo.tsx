import React from 'react';

export default function Logo() {
  return (
    <div className="flex items-center gap-2 group cursor-pointer" aria-label="ToolkitPro Logo">
      {/* Icon: Gradient Box with a Tool Icon */}
      <div className="relative flex items-center justify-center w-9 h-9 overflow-hidden rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 shadow-md group-hover:shadow-indigo-500/30 transition-all duration-300">
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-5 h-5 z-10 group-hover:scale-110 transition-transform duration-300"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a2 2 0 0 1 2.83 0l.3.3a2 2 0 0 1 0 2.83l-3.77 3.77a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0" />
          <path d="m21.6 18.6-3.1-3.1-4.6 4.6 3.1 3.1z" />
          <path d="M11.7 8.1 3.9 15.9l1.5 1.5-1.5 1.5L2.4 17.4l-1.5 1.5 2.1 2.1 1.5-1.5 1.5 1.5L4.5 22.5l7.8-7.8" />
        </svg>
      </div>

      {/* Text: Bold Brand Name */}
      <div className="flex flex-col">
        <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">
          Toolkit<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Pro</span>
        </span>
        
        {/* --- FIX: Using text-slate-700 for 100% WCAG AA contrast at small 9px size --- */}
        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-700 mt-0.5">
          Master Utility Hub
        </span>
      </div>
    </div>
  );
}