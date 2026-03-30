export type CategorySlug =
  | "pdf"
  | "image"
  | "seo"
  | "developer"
  | "text"
  | "calculators"
  | "converters"
  | "business";

export interface CategoryDef {
  slug: CategorySlug;
  label: string;
  navLabel: string;
  description: string;
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "pdf",
    label: "PDF Tools",
    navLabel: "PDF Tools",
    description:
      "Merge, split, compress, convert, and optimize PDF files in your browser.",
  },
  {
    slug: "image",
    label: "Image Tools",
    navLabel: "Image Tools",
    description:
      "Compress, resize, convert, and tweak images without uploading to unknown servers.",
  },
  {
    slug: "seo",
    label: "SEO Tools",
    navLabel: "SEO Tools",
    description:
      "Meta tags, SERP previews, slug helpers, and lightweight SEO utilities for publishers.",
  },
  {
    slug: "developer",
    label: "Developer Tools",
    navLabel: "Developer Tools",
    description:
      "Format JSON, encode strings, test regex, decode JWTs, and other daily dev helpers.",
  },
  {
    slug: "text",
    label: "Text Tools",
    navLabel: "Text Tools",
    description:
      "Count words, clean text, convert cases, extract URLs, and automate copywriting prep.",
  },
  {
    slug: "calculators",
    label: "Calculators",
    navLabel: "Calculators",
    description:
      "Loan, tip, BMI, GPA, tax, interest, and business math calculators with clear results.",
  },
  {
    slug: "converters",
    label: "Converters",
    navLabel: "Converters",
    description:
      "Temperature, units, color codes, CSV/JSON, time zones, and numeral conversions.",
  },
  {
    slug: "business",
    label: "Business Tools",
    navLabel: "Business Tools",
    description:
      "Invoices, quotes, purchase orders, credit notes, and margin calculators for operators.",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
) as Record<CategorySlug, CategoryDef>;
