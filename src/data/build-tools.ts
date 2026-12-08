import type { CategorySlug } from "@/lib/categories";
import type { ToolBadge, ToolDef, ToolFAQ } from "@/lib/types";

const CATEGORY_HOW_TO: Record<CategorySlug, (name: string) => string[]> = {
  pdf: (name) => [
    `Drop your PDF or image file into ${name}, or click the upload zone to browse from your device.`,
    `Adjust any tool options—such as page range, rotation angle, watermark label, or file order.`,
    `Click the action button to process the document directly in your browser without uploading to external servers.`,
    `Inspect the output summary and download the finished file to your computer or phone.`,
  ],
  image: (name) => [
    `Upload an image from your device (or paste an image directly from your clipboard where supported).`,
    `Configure target dimensions, quality, crop ratio, or output format to match your destination.`,
    `Run ${name} to render the updated asset locally using HTML5 Canvas.`,
    `Preview the size and visual quality, then download or copy the final image.`,
  ],
  seo: (name) => [
    `Enter your page title, description, URL, or HTML snippet into ${name}.`,
    `Review live character counts, structure checks, or SERP previews as you refine your copy.`,
    `Resolve any warnings around truncation, casing, or missing attributes.`,
    `Copy the clean markup or checklist output and paste it into your CMS or page <head>.`,
  ],
  developer: (name) => [
    `Paste or type your JSON, XML, YAML, code snippet, or string into the input panel of ${name}.`,
    `Choose the mode or options you need (such as encode vs. decode, indentation, or regex flags).`,
    `Click the run button—or view live output immediately as you edit.`,
    `Copy the formatted or decoded result in one click for use in your editor, API client, or terminal.`,
  ],
  text: () => [
    `Paste or type your text into the editor box above.`,
    `Toggle any transformation options such as sort order, delimiter, case style, or regex matching.`,
    `Review the live counts or cleaned text output instantaneously.`,
    `Copy the processed text to your clipboard and paste it into your document or CMS.`,
  ],
  calculators: (name) => [
    `Enter your numbers—such as principal, rate, dates, weight, or subtotal—into ${name}.`,
    `Select the matching units, frequency, or tax/tip percentage if applicable.`,
    `Read the live calculated total and breakdown directly below the inputs.`,
    `Tweak any variable to compare scenarios side by side before making a decision.`,
  ],
  converters: (name) => [
    `Type or paste the source value into ${name}.`,
    `Select the source and target units, format, or time zone.`,
    `Check the instant converted result and any secondary format equivalents.`,
    `Copy the output directly or flip inputs to convert in the reverse direction.`,
  ],
  business: (name) => [
    `Fill in your company details, line items, rates, or financial assumptions in ${name}.`,
    `Review auto-calculated subtotals, taxes, margins, or payment dates in real time.`,
    `Double-check currency, quantities, and client notes for accuracy.`,
    `Export a clean printable PDF or copy the computed figures into your accounting sheet.`,
  ],
};

const CATEGORY_FEATURES: Record<CategorySlug, (name: string) => string[]> = {
  pdf: (name) => [
    `100% browser-based execution: ${name} processes documents locally so sensitive files never leave your device.`,
    `No watermarks, no account wall, and no daily cap on standard browser-sized PDFs.`,
    `Works across desktop and mobile browsers—Chrome, Safari, Firefox, and Edge.`,
  ],
  image: () => [
    `Local Canvas processing ensures your photos and brand assets stay private on your device.`,
    `Instant size comparison and preview before saving, helping keep web pages fast.`,
    `Zero software installation required—ideal for quick social, blog, and e-commerce prep.`,
  ],
  seo: () => [
    `Live feedback aligned with modern search engine display widths and markup standards.`,
    `Outputs clean, copy-ready HTML, XML, or JSON-LD without bloated boilerplate.`,
    `Fast, distraction-free workspace for content editors, marketers, and web developers.`,
  ],
  developer: () => [
    `Runs locally in JavaScript with zero server round-trips—safe for API payloads, configs, and tokens.`,
    `Clear syntax validation and readable monospace output with one-click copy.`,
    `Built for everyday debugging workflows on desktop and mobile browsers.`,
  ],
  text: () => [
    `Instant real-time processing as you type or paste—no submit delays.`,
    `Handles multi-line lists, essays, and unstructured notes cleanly in one view.`,
    `Privacy-friendly: drafts stay in browser memory and disappear when you close the tab.`,
  ],
  calculators: () => [
    `Real-time recalculation as you adjust sliders or numeric inputs.`,
    `Clear visual breakdown of totals, rates, and intermediate values.`,
    `Mobile-ready controls designed for quick checks on the go.`,
  ],
  converters: () => [
    `Accurate, deterministic unit and format conversions updated instantly as you type.`,
    `Handles common developer, science, and everyday measurement standards cleanly.`,
    `Lightweight interface with zero sign-up friction.`,
  ],
  business: () => [
    `Clean, client-ready layouts with automatic tax, subtotal, and total calculations.`,
    `Print-optimized formatting and browser PDF export without subscription lock-in.`,
    `All financial inputs stay local in your browser for complete confidentiality.`,
  ],
};

const CATEGORY_BENEFITS: Record<CategorySlug, (name: string) => string[]> = {
  pdf: (name) => [
    `Complete quick document edits with ${name} without paying for heavyweight desktop suites.`,
    `Keep contracts, tax forms, and client files private through local browser processing.`,
    `Move directly between merging, splitting, compressing, and converting in one workspace.`,
  ],
  image: () => [
    `Shrink page weight and improve Core Web Vitals before uploading assets to your site.`,
    `Standardize aspect ratios, formats, and favicons across web and social channels.`,
    `Edit single graphics in seconds without launching Photoshop or Figma.`,
  ],
  seo: () => [
    `Catch truncated titles, awkward slugs, and broken heading levels before publishing.`,
    `Ship valid Open Graph, Twitter Card, canonical, and FAQ JSON-LD markup faster.`,
    `Improve search click-through rates with realistic snippet previews.`,
  ],
  developer: () => [
    `Inspect payloads, decode tokens, and test regular expressions without sending secrets to third-party APIs.`,
    `Eliminate manual formatting errors when switching between JSON, YAML, TOML, and XML.`,
    `Save time with instant, repeatable browser utilities accessible from any machine.`,
  ],
  text: () => [
    `Meet strict word and character limits for essays, social posts, and metadata.`,
    `Clean messy copy-pasted lists, duplicate lines, and extra whitespace in seconds.`,
    `Extract structured contacts or URLs from raw notes without writing custom scripts.`,
  ],
  calculators: () => [
    `Compare multiple financial or academic scenarios quickly without building a spreadsheet.`,
    `Verify percentages, taxes, discounts, and loan payments with transparent formulas.`,
    `Accessible from any phone or laptop with zero downloads.`,
  ],
  converters: () => [
    `Eliminate manual arithmetic mistakes when working across metric, imperial, or digital units.`,
    `Bridge spreadsheets, APIs, and design systems with instant CSV/JSON and RGB/HEX conversion.`,
    `Save bookmarkable single-purpose converters for daily reference.`,
  ],
  business: () => [
    `Send polished invoices, quotes, purchase orders, and receipts in minutes.`,
    `Price products and freelance engagements accurately using break-even and margin math.`,
    `Keep internal business numbers private—nothing is stored in a cloud database.`,
  ],
};

function makeFaq(name: string, category: CategorySlug, shortDescription: string): ToolFAQ[] {
  const isFileTool = category === "pdf" || category === "image";
  const privacyAnswer = isFileTool
    ? `No. ${name} processes your files directly inside your web browser using local JavaScript libraries. Your documents and images are not uploaded to or stored on our servers.`
    : `No. Everything you enter into ${name} stays in your browser memory during your session and is never transmitted to a backend database.`;

  const extraQ: ToolFAQ =
    category === "pdf"
      ? {
          q: `Will ${name} add a watermark or limit my pages?`,
          a: `ToolkitPro never adds promotional watermarks to your output. Processing capacity depends only on your device's available browser memory.`,
        }
      : category === "image"
      ? {
          q: `Does ${name} reduce image sharpness?`,
          a: `Lossless operations (like PNG conversion, flipping, or rotating) preserve pixel quality. When compressing or resizing, you can adjust quality settings to balance file size and clarity.`,
        }
      : category === "calculators" || category === "business"
      ? {
          q: `Can I use results from ${name} for official filings or accounting?`,
          a: `${name} provides fast, reliable estimates and printable templates for day-to-day workflows. For regulated tax, legal, or medical decisions, always verify figures with a qualified professional.`,
        }
      : {
          q: `What does ${name} do?`,
          a: `${shortDescription} It runs instantaneously in modern desktop and mobile browsers without requiring an account.`,
        };

  return [
    {
      q: `Is ${name} free to use?`,
      a: `Yes. ${name} is completely free on ToolkitPro with no account registration, paywall, or software download required.`,
    },
    {
      q: `Are my files or inputs uploaded to a server?`,
      a: privacyAnswer,
    },
    extraQ,
    {
      q: `Does ${name} work on mobile phones and tablets?`,
      a: `Yes. The interface adapts cleanly to iOS, Android, macOS, Windows, and ChromeOS browsers. For very large PDFs or high-resolution images, a desktop browser typically offers more memory.`,
    },
  ];
}

export interface RawTool {
  slug: string;
  name: string;
  category: CategorySlug;
  shortDescription: string;
  keywords: string[];
  impl: string;
  relatedSlugs: string[];
  popular?: boolean;
  addedAt?: string;
  /** Optional; if omitted, derived: popular → HOT, else addedAt → NEW */
  badge?: ToolBadge;
  /** optional overrides */
  features?: string[];
  howToSteps?: string[];
  benefits?: string[];
  longTailPhrases?: string[];
  /** Specific icon name from lucide-react */
  icon?: string;
}

export function finalizeTool(r: RawTool): ToolDef {
  const features = r.features ?? CATEGORY_FEATURES[r.category](r.name);
  const howToSteps = r.howToSteps ?? CATEGORY_HOW_TO[r.category](r.name);
  const benefits = r.benefits ?? CATEGORY_BENEFITS[r.category](r.name);
  const longTailPhrases =
    r.longTailPhrases ??
    [
      `free ${r.name.toLowerCase()} online`,
      `${r.keywords[0] ?? r.slug.replace(/-/g, " ")} in browser`,
      `private ${r.name.toLowerCase()} no upload`,
    ];
  const badge: ToolBadge | undefined =
    r.badge ?? (r.popular ? "HOT" : r.addedAt ? "NEW" : undefined);

  return {
    slug: r.slug,
    name: r.name,
    category: r.category,
    shortDescription: r.shortDescription,
    keywords: r.keywords,
    longTailPhrases,
    features,
    howToSteps,
    benefits,
    faq: makeFaq(r.name, r.category, r.shortDescription),
    relatedSlugs: r.relatedSlugs,
    popular: r.popular,
    addedAt: r.addedAt,
    badge,
    impl: r.impl,
    icon: r.icon,
  };
}