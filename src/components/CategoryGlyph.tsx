import type { CategorySlug } from "@/lib/categories";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Briefcase,
  Calculator,
  Code2,
  FileText,
  Image as ImageIconLucide,
  Search,
  Type,
} from "lucide-react";

const CATEGORY_ICON: Record<CategorySlug, LucideIcon> = {
  pdf: FileText,
  image: ImageIconLucide,
  seo: Search,
  developer: Code2,
  text: Type,
  calculators: Calculator,
  converters: ArrowLeftRight,
  business: Briefcase,
};

/** Small category icon using ToolkitPro sky → violet gradient (matches header/logo). */
export function CategoryGlyph({ category, className }: { category: CategorySlug; className?: string }) {
  const Icon = CATEGORY_ICON[category];
  return (
    <span
      className={`inline-flex shrink-0 rounded-lg bg-gradient-to-br from-sky-500 to-violet-600 p-1.5 text-white shadow-sm ring-1 ring-white/20 ${className ?? ""}`}
      aria-hidden
    >
      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.25} />
    </span>
  );
}
