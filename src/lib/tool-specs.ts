import type { ToolDef } from "./types";

export interface ToolSpec {
  input: string;
  output: string;
  engine: string;
  useCase: string;
  bestPractice: string;
}

const SPECIFIC_SPECS: Record<string, Partial<ToolSpec>> = {
  "pdf-merger": {
    input: "2 or more PDF files (.pdf)",
    output: "Single combined PDF document",
    engine: "Client-side pdf-lib assembly",
    useCase: "Combining monthly invoices, contract appendices, scanned receipts, or study handouts into one ordered file.",
    bestPractice: "Drag file cards into the exact sequence you need before clicking Merge—original page sizes and vector fonts are preserved.",
  },
  "pdf-splitter": {
    input: "Multi-page PDF (.pdf)",
    output: "Individual single-page PDFs",
    engine: "Client-side pdf-lib page extraction",
    useCase: "Separating multi-invoice packets, individual certificates, or chapters for separate sharing.",
    bestPractice: "Download individual pages selectively from the output grid or click Download All when you need every page.",
  },
  "pdf-compressor": {
    input: "Single PDF document (.pdf)",
    output: "Stream-optimized PDF (.pdf)",
    engine: "Client-side pdf-lib object streams",
    useCase: "Trimming bloated PDF metadata and redundant objects before emailing or uploading to portals.",
    bestPractice: "Compare Original vs Output size right on the completion screen; vector and text-heavy PDFs compress cleanly without blur.",
  },
  "image-compressor": {
    input: "JPG, PNG, or WebP images",
    output: "Optimized JPEG image",
    engine: "Browser Web Worker compression",
    useCase: "Reducing hero banner and product photo weight to pass Google Core Web Vitals (LCP).",
    bestPractice: "Start around 75% quality—most photographs drop 50–75% in file size with virtually zero visible artifacts.",
  },
  "json-formatter": {
    input: "Raw or minified JSON text",
    output: "Indented, validated JSON",
    engine: "Native browser JSON parser",
    useCase: "Inspecting REST API responses, webhook payloads, package.json configs, and debugging syntax errors.",
    bestPractice: "Check the exact syntax error message if validation fails—common culprits are trailing commas or single-quoted keys.",
  },
  "serp-snippet-preview": {
    input: "Page title, URL, and meta description",
    output: "Live desktop Google SERP simulation",
    engine: "Real-time DOM snippet renderer",
    useCase: "Crafting high-CTR search titles and meta descriptions before publishing blog posts or landing pages.",
    bestPractice: "Keep titles under ~60 characters and descriptions around 145–158 characters with a clear reader benefit.",
  },
  "invoice-generator": {
    input: "Business, client, line items, discount & tax",
    output: "Print-ready A4 PDF invoice",
    engine: "Local HTML5 Canvas + jsPDF",
    useCase: "Billing freelance clients, agency milestones, and small-business orders in USD, EUR, GBP, BDT, or INR.",
    bestPractice: "Include an invoice number, explicit payment terms (e.g. Net 30), and itemized descriptions to speed up approval.",
  },
  "bmi-calculator": {
    input: "Height & weight (Metric or Imperial)",
    output: "BMI score, WHO category & healthy range",
    engine: "Standard Quetelet BMI formula",
    useCase: "Quickly estimating adult body mass index and checking the corresponding healthy weight band.",
    bestPractice: "Remember BMI is a population screening indicator and does not distinguish muscle mass from body fat.",
  },
};

export function getToolSpecs(tool: ToolDef): ToolSpec {
  const override = SPECIFIC_SPECS[tool.slug] ?? {};

  const defaultsByCategory: Record<ToolDef["category"], ToolSpec> = {
    pdf: {
      input: "PDF or image files (.pdf / .jpg / .png)",
      output: "Processed PDF, images, or plain text",
      engine: "Client-side pdf-lib & PDF.js",
      useCase: `Fast browser-based handling for ${tool.name.toLowerCase()} workflows—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Always verify the output preview or page count before archiving or emailing important business documents.",
    },
    image: {
      input: "JPG, PNG, WebP, or Base64 artwork",
      output: "Optimized PNG, JPG, SVG, or Data URL",
      engine: "HTML5 Canvas & Web Workers",
      useCase: `Preparing web, social, and UI graphics with ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Use PNG for sharp logos and transparency, and compressed JPG/WebP for photographs to keep pages lightweight.",
    },
    seo: {
      input: "Page copy, URLs, or HTML metadata",
      output: "Valid HTML tags, XML, JSON-LD, or audit metrics",
      engine: "Instant client-side analyzer",
      useCase: `Auditing and generating search markup via ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Validate generated tags in Google Rich Results Test or Search Console after deploying template changes.",
    },
    developer: {
      input: "Structured code, tokens, or raw strings",
      output: "Formatted, encoded, hashed, or diffed output",
      engine: "Native JS & Web Crypto API",
      useCase: `Everyday debugging and transformation with ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Because execution stays strictly inside your browser tab, API samples and config drafts are never logged on external servers.",
    },
    text: {
      input: "Plain text, lists, or draft copy",
      output: "Cleaned text or live writing metrics",
      engine: "Real-time client string processor",
      useCase: `Editing, counting, and cleaning copy with ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Use one-click Copy after transforming long drafts to preserve exact spacing and line endings.",
    },
    calculators: {
      input: "Numeric parameters, rates, or dates",
      output: "Live calculated totals & visual breakdown",
      engine: "Deterministic client math engine",
      useCase: `Modeling scenarios quickly with ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Test conservative and optimistic inputs side by side, and consult a qualified professional for formal financial or medical decisions.",
    },
    converters: {
      input: "Source measurement, color, timestamp, or data",
      output: "Converted unit, format, or downloadable file",
      engine: "Bi-directional client converter",
      useCase: `Translating formats and units accurately via ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Double-check unit standards (e.g. IEC 1024 vs SI 1000, or seconds vs milliseconds) when pasting technical specs.",
    },
    business: {
      input: "Company details, line items, or financial figures",
      output: "Printable A4 PDF or business metrics",
      engine: "Client-side jsPDF & live math",
      useCase: `Streamlining client billing and pricing with ${tool.name}—${tool.shortDescription.charAt(0).toLowerCase()}${tool.shortDescription.slice(1)}`,
      bestPractice: "Verify currency, tax rate, and payment due date in the live document preview before exporting your final PDF.",
    },
  };

  return {
    ...defaultsByCategory[tool.category],
    ...override,
  };
}
