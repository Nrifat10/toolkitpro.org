import Link from "next/link";
import * as Icons from "lucide-react";
import type { ToolDef } from "@/lib/types";

export function ToolCard({ tool }: { tool: ToolDef }) {
  const badge = tool.badge;

  // ম্যাজিকটা এখানে! 'any' সরিয়ে প্রপার টাইপ ব্যবহার করা হয়েছে
  const iconName = tool.icon || "Code";
  const IconComponent = (Icons[iconName as keyof typeof Icons] as React.ElementType) || Icons.Code;

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative block p-6 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full"
    >
      <div className="flex items-start justify-between mb-4">
        {/* Icon Box: Bolt AI Style with Unique Icons */}
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center group-hover:from-blue-100 group-hover:to-indigo-100 transition-colors text-blue-600 shadow-sm">
          <IconComponent className="w-6 h-6 stroke-[1.5]" />
        </div>

        {/* Badges: Bolt AI Style */}
        <div className="flex gap-1.5">
          {badge === "HOT" && (
            <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-[11px] font-semibold rounded-md uppercase tracking-wide">
              Popular
            </span>
          )}
          {badge === "NEW" && (
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-[11px] font-semibold rounded-md uppercase tracking-wide">
              New
            </span>
          )}
        </div>
      </div>

      {/* Text Content */}
      <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {tool.name}
      </h3>
      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
        {tool.shortDescription}
      </p>
    </Link>
  );
}