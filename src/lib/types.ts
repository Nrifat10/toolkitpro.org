import type { CategorySlug } from "./categories";

export type ToolBadge = "HOT" | "NEW";

export interface ToolFAQ {
  q: string;
  a: string;
}

export interface ToolDef {
  slug: string;
  name: string;
  category: CategorySlug;
  shortDescription: string;
  keywords: string[];
  longTailPhrases: string[];
  features: string[];
  howToSteps: string[];
  benefits: string[];
  faq: ToolFAQ[];
  relatedSlugs: string[];
  popular?: boolean;
  addedAt?: string;
  /** Visual label on tool cards (also derivable from popular / addedAt in build pipeline). */
  badge?: ToolBadge;
  /** Maps to client component in implementations registry */
  impl: string;
  /** Specific icon name from lucide-react */
  icon?: string;
}