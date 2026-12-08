export type CategorySlug =
  | "pdf"
  | "image"
  | "seo"
  | "developer"
  | "text"
  | "calculators"
  | "converters"
  | "business";

export interface CategoryAccent {
  bg: string;
  text: string;
  border: string;
  badgeBg: string;
  dot: string;
}

export interface CategoryDef {
  slug: CategorySlug;
  label: string;
  navLabel: string;
  icon: string;
  description: string;
  longDescription: string;
  accent: CategoryAccent;
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "pdf",
    label: "PDF Tools",
    navLabel: "PDF",
    icon: "FileText",
    description:
      "Merge, split, compress, rotate, watermark, and convert PDF documents right in your browser.",
    longDescription:
      "Handle everyday PDF jobs without installing desktop software or uploading confidential documents to remote servers. Every PDF utility runs locally using client-side libraries so contracts, invoices, and reports stay on your device.",
    accent: {
      bg: "bg-red-50",
      text: "text-red-700",
      border: "border-red-200/80",
      badgeBg: "bg-red-100/80",
      dot: "bg-red-500",
    },
  },
  {
    slug: "image",
    label: "Image Tools",
    navLabel: "Image",
    icon: "Image",
    description:
      "Compress, resize, crop, convert formats, generate favicons, and create QR codes instantly.",
    longDescription:
      "Optimize product photos, screenshots, and web graphics with HTML5 Canvas processing right on your machine. Convert between JPG, PNG, WebP, and Base64, or generate crisp QR codes and rounded avatars in seconds.",
    accent: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200/80",
      badgeBg: "bg-amber-100/80",
      dot: "bg-amber-500",
    },
  },
  {
    slug: "seo",
    label: "SEO Tools",
    navLabel: "SEO",
    icon: "Search",
    description:
      "Preview Google SERP snippets, build meta and Open Graph tags, check titles, and create JSON-LD.",
    longDescription:
      "Audit on-page metadata and technical search markup before publishing. Validate title lengths, meta descriptions, heading hierarchy, canonical tags, robots.txt directives, and FAQ structured data.",
    accent: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200/80",
      badgeBg: "bg-emerald-100/80",
      dot: "bg-emerald-500",
    },
  },
  {
    slug: "developer",
    label: "Developer Tools",
    navLabel: "Developer",
    icon: "Terminal",
    description:
      "Format JSON & XML, test regex, inspect JWTs, generate hashes and UUIDs, and diff text.",
    longDescription:
      "Speed up debugging and data inspection with zero-latency browser utilities. Prettify or minify JSON, convert YAML and TOML, encode Base64/URLs/HTML entities, generate SHA-256 hashes, and inspect JWT payloads privately.",
    accent: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      border: "border-blue-200/80",
      badgeBg: "bg-blue-100/80",
      dot: "bg-blue-600",
    },
  },
  {
    slug: "text",
    label: "Text Tools",
    navLabel: "Text",
    icon: "Type",
    description:
      "Count words and characters, convert text case, remove duplicates, sort lists, and extract links.",
    longDescription:
      "Clean, transform, and analyze copy without opening a spreadsheet or code editor. Perfect for writers, editors, students, and analysts prepping articles, social posts, and clean lists.",
    accent: {
      bg: "bg-teal-50",
      text: "text-teal-700",
      border: "border-teal-200/80",
      badgeBg: "bg-teal-100/80",
      dot: "bg-teal-600",
    },
  },
  {
    slug: "calculators",
    label: "Calculators",
    navLabel: "Calculators",
    icon: "Percent",
    description:
      "Mortgage, loan, compound interest, BMI, GPA, sales tax, tip, and everyday math calculators.",
    longDescription:
      "Get instant, transparent calculations for personal finance, health estimates, school grades, and daily shopping. Every formula updates live as you type with clear breakdowns.",
    accent: {
      bg: "bg-indigo-50",
      text: "text-indigo-700",
      border: "border-indigo-200/80",
      badgeBg: "bg-indigo-100/80",
      dot: "bg-indigo-600",
    },
  },
  {
    slug: "converters",
    label: "Converters",
    navLabel: "Converters",
    icon: "ArrowLeftRight",
    description:
      "Convert units, temperatures, colors, CSV/JSON, Unix timestamps, time zones, and numerals.",
    longDescription:
      "Switch smoothly between metric and imperial units, data storage sizes, hex/binary numbers, CSS RGB/HEX colors, and spreadsheet formats — all with instant bi-directional updates.",
    accent: {
      bg: "bg-cyan-50",
      text: "text-cyan-700",
      border: "border-cyan-200/80",
      badgeBg: "bg-cyan-100/80",
      dot: "bg-cyan-600",
    },
  },
  {
    slug: "business",
    label: "Business Tools",
    navLabel: "Business",
    icon: "Briefcase",
    description:
      "Generate printable invoices, quotes, purchase orders, receipts, and calculate margins or ROI.",
    longDescription:
      "Run lean operations with ready-to-print business documents and financial planning tools. Export clean PDFs for clients and model profit margins, break-even points, freelance rates, and SaaS churn.",
    accent: {
      bg: "bg-stone-100",
      text: "text-stone-700",
      border: "border-stone-300/80",
      badgeBg: "bg-stone-200/80",
      dot: "bg-stone-600",
    },
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
) as Record<CategorySlug, CategoryDef>;
