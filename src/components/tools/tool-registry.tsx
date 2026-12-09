"use client";

import { useEffect, useState, type ComponentType } from "react";

type CategoryGroup =
  | "pdf"
  | "image"
  | "seo"
  | "developer"
  | "text"
  | "calculators"
  | "converters"
  | "business";

const IMPL_TO_GROUP: Record<string, CategoryGroup> = {
  // PDF
  "pdf-merger": "pdf",
  "pdf-splitter": "pdf",
  "pdf-compressor": "pdf",
  "pdf-rotator": "pdf",
  "jpg-to-pdf": "pdf",
  "pdf-to-jpg": "pdf",
  "png-to-pdf": "pdf",
  "pdf-to-png": "pdf",
  "extract-pdf-text": "pdf",
  "pdf-metadata-viewer": "pdf",
  "pdf-encrypt": "pdf",
  "pdf-watermark": "pdf",
  "html-to-pdf": "pdf",
  "pdf-grayscale": "pdf",
  "pdf-page-extractor": "pdf",
  "compare-pdf-text": "pdf",
  "sign-pdf-stamp": "pdf",
  "webp-to-pdf": "pdf",
  "pdf-thumbnail-preview": "pdf",
  "pdf-invoice-append": "pdf",

  // Image
  "image-compressor": "image",
  "image-resizer": "image",
  "image-cropper": "image",
  "png-to-jpg": "image",
  "jpg-to-png": "image",
  "webp-converter": "image",
  "image-to-base64": "image",
  "base64-to-image": "image",
  "favicon-generator": "image",
  "image-flipper": "image",
  "image-rotator": "image",
  "color-pick-image": "image",
  "image-grayscale": "image",
  "rounded-image-mask": "image",
  "qr-code-generator": "image",

  // SEO
  "meta-tag-generator": "seo",
  "open-graph-generator": "seo",
  "slug-generator": "seo",
  "keyword-density-checker": "seo",
  "title-length-checker": "seo",
  "meta-description-optimizer": "seo",
  "robots-txt-generator": "seo",
  "xml-sitemap-generator": "seo",
  "schema-jsonld-faq": "seo",
  "seo-url-checker": "seo",
  "heading-analyzer": "seo",
  "serp-snippet-preview": "seo",
  "canonical-tag-generator": "seo",
  "hreflang-generator": "seo",
  "twitter-card-generator": "seo",

  // Developer
  "json-formatter": "developer",
  "json-minifier": "developer",
  "xml-formatter": "developer",
  "yaml-to-json": "developer",
  "toml-to-json": "developer",
  "css-minifier": "developer",
  "base64-encoder": "developer",
  "url-encoder": "developer",
  "html-encoder": "developer",
  "hash-generator": "developer",
  "uuid-generator": "developer",
  "regex-tester": "developer",
  "jwt-decoder": "developer",
  "timestamp-converter": "developer",
  "cron-helper": "developer",
  "diff-checker": "developer",

  // Text
  "word-counter": "text",
  "character-counter": "text",
  "case-converter": "text",
  "remove-line-breaks": "text",
  "sort-lines-alpha": "text",
  "duplicate-line-remover": "text",
  "find-replace-text": "text",
  "lorem-ipsum-generator": "text",
  "text-to-slug": "text",
  "alphabetize-list-tool": "text",
  "reverse-text": "text",
  "remove-extra-spaces": "text",
  "extract-emails": "text",
  "extract-urls": "text",
  "paragraph-counter": "text",

  // Calculators
  "bmi-calculator": "calculators",
  "loan-calculator": "calculators",
  "mortgage-calculator": "calculators",
  "tip-calculator": "calculators",
  "percentage-calculator": "calculators",
  "age-calculator": "calculators",
  "gpa-calculator": "calculators",
  "compound-interest-calculator": "calculators",
  "payroll-tax-estimator": "calculators",
  "discount-calculator": "calculators",
  "sales-tax-calculator": "calculators",
  "fuel-cost-calculator": "calculators",
  "grade-calculator": "calculators",
  "ovulation-estimator": "calculators",
  "calorie-estimator": "calculators",

  // Converters
  "celsius-fahrenheit-converter": "converters",
  "meters-feet-converter": "converters",
  "kilometers-miles-converter": "converters",
  "kg-pounds-converter": "converters",
  "bytes-unit-converter": "converters",
  "hex-decimal-converter": "converters",
  "binary-decimal-converter": "converters",
  "rgb-hex-converter": "converters",
  "json-to-csv": "converters",
  "csv-to-json": "converters",
  "epoch-time-converter": "converters",
  "timezone-converter": "converters",
  "reading-time-calculator": "converters",
  "roman-numeral-converter": "converters",
  "number-to-words": "converters",

  // Business
  "invoice-generator": "business",
  "credit-note-generator": "business",
  "purchase-order-generator": "business",
  "quote-generator": "business",
  "profit-margin-calculator": "business",
  "break-even-calculator": "business",
  "roi-calculator": "business",
  "hourly-rate-calculator": "business",
  "commission-calculator": "business",
  "markup-calculator": "business",
  "paystub-lite-generator": "business",
  "receipt-lite-generator": "business",
  "business-loan-calculator": "business",
  "invoice-due-date-calculator": "business",
  "churn-impact-calculator": "business",
};

const groupCache = new Map<CategoryGroup, Record<string, ComponentType>>();

async function loadGroup(group: CategoryGroup): Promise<Record<string, ComponentType>> {
  const cached = groupCache.get(group);
  if (cached) return cached;

  let map: Record<string, ComponentType>;
  switch (group) {
    case "pdf": {
      const m = await import("./implementations/pdf-tools");
      const PdfToJpg = () => <m.PdfToImage ext="jpg" />;
      const PdfToPng = () => <m.PdfToImage ext="png" />;
      map = {
        "pdf-merger": m.PdfMerger,
        "pdf-splitter": m.PdfSplitter,
        "pdf-compressor": m.PdfCompressor,
        "pdf-rotator": m.PdfRotator,
        "jpg-to-pdf": m.JpgToPdf,
        "pdf-to-jpg": PdfToJpg,
        "png-to-pdf": m.PngToPdf,
        "pdf-to-png": PdfToPng,
        "extract-pdf-text": m.ExtractPdfText,
        "pdf-metadata-viewer": m.PdfMetadataViewer,
        "pdf-encrypt": m.PdfEncrypt,
        "pdf-watermark": m.PdfWatermark,
        "html-to-pdf": m.HtmlToPdf,
        "pdf-grayscale": m.PdfGrayscale,
        "pdf-page-extractor": m.PdfPageExtractor,
        "compare-pdf-text": m.ComparePdfText,
        "sign-pdf-stamp": m.SignPdfStamp,
        "webp-to-pdf": m.WebpToPdf,
        "pdf-thumbnail-preview": m.PdfThumbnailPreview,
        "pdf-invoice-append": m.PdfInvoiceAppend,
      };
      break;
    }
    case "image": {
      const m = await import("./implementations/image-tools");
      map = {
        "image-compressor": m.ImageCompressor,
        "image-resizer": m.ImageResizer,
        "image-cropper": m.ImageCropper,
        "png-to-jpg": m.PngToJpg,
        "jpg-to-png": m.JpgToPng,
        "webp-converter": m.WebpConverter,
        "image-to-base64": m.ImageToBase64,
        "base64-to-image": m.Base64ToImage,
        "favicon-generator": m.FaviconGenerator,
        "image-flipper": m.ImageFlipper,
        "image-rotator": m.ImageRotator,
        "color-pick-image": m.ColorPickImage,
        "image-grayscale": m.ImageGrayscale,
        "rounded-image-mask": m.RoundedImageMask,
        "qr-code-generator": m.QrCodeGenerator,
      };
      break;
    }
    case "seo": {
      const m = await import("./implementations/seo-tools");
      map = {
        "meta-tag-generator": m.MetaTagGenerator,
        "open-graph-generator": m.OpenGraphGenerator,
        "slug-generator": m.SlugGenerator,
        "keyword-density-checker": m.KeywordDensityChecker,
        "title-length-checker": m.TitleLengthChecker,
        "meta-description-optimizer": m.MetaDescriptionOptimizer,
        "robots-txt-generator": m.RobotsTxtGenerator,
        "xml-sitemap-generator": m.XmlSitemapGenerator,
        "schema-jsonld-faq": m.SchemaJsonldFaq,
        "seo-url-checker": m.SeoUrlChecker,
        "heading-analyzer": m.HeadingAnalyzer,
        "serp-snippet-preview": m.SerpSnippetPreview,
        "canonical-tag-generator": m.CanonicalTagGenerator,
        "hreflang-generator": m.HreflangGenerator,
        "twitter-card-generator": m.TwitterCardGenerator,
      };
      break;
    }
    case "developer": {
      const m = await import("./implementations/developer-tools");
      map = {
        "json-formatter": m.JsonFormatter,
        "json-minifier": m.JsonMinifier,
        "xml-formatter": m.XmlFormatter,
        "yaml-to-json": m.YamlToJson,
        "toml-to-json": m.TomlToJson,
        "css-minifier": m.CssMinifier,
        "base64-encoder": m.Base64Encoder,
        "url-encoder": m.UrlEncoder,
        "html-encoder": m.HtmlEncoder,
        "hash-generator": m.HashGenerator,
        "uuid-generator": m.UuidGenerator,
        "regex-tester": m.RegexTester,
        "jwt-decoder": m.JwtDecoder,
        "timestamp-converter": m.TimestampConverter,
        "cron-helper": m.CronHelper,
        "diff-checker": m.DiffChecker,
      };
      break;
    }
    case "text": {
      const m = await import("./implementations/text-tools");
      map = {
        "word-counter": m.WordCounter,
        "character-counter": m.CharacterCounter,
        "case-converter": m.CaseConverter,
        "remove-line-breaks": m.RemoveLineBreaks,
        "sort-lines-alpha": m.SortLinesAlpha,
        "duplicate-line-remover": m.DuplicateLineRemover,
        "find-replace-text": m.FindReplaceText,
        "lorem-ipsum-generator": m.LoremIpsumGenerator,
        "text-to-slug": m.TextToSlug,
        "alphabetize-list-tool": m.AlphabetizeListTool,
        "reverse-text": m.ReverseText,
        "remove-extra-spaces": m.RemoveExtraSpaces,
        "extract-emails": m.ExtractEmails,
        "extract-urls": m.ExtractUrls,
        "paragraph-counter": m.ParagraphCounter,
      };
      break;
    }
    case "calculators": {
      const m = await import("./implementations/calculator-tools");
      map = {
        "bmi-calculator": m.BmiCalculator,
        "loan-calculator": m.LoanCalculator,
        "mortgage-calculator": m.MortgageCalculator,
        "tip-calculator": m.TipCalculator,
        "percentage-calculator": m.PercentageCalculator,
        "age-calculator": m.AgeCalculator,
        "gpa-calculator": m.GpaCalculator,
        "compound-interest-calculator": m.CompoundInterestCalculator,
        "payroll-tax-estimator": m.PayrollTaxEstimator,
        "discount-calculator": m.DiscountCalculator,
        "sales-tax-calculator": m.SalesTaxCalculator,
        "fuel-cost-calculator": m.FuelCostCalculator,
        "grade-calculator": m.GradeCalculator,
        "ovulation-estimator": m.OvulationEstimator,
        "calorie-estimator": m.CalorieEstimator,
      };
      break;
    }
    case "converters": {
      const m = await import("./implementations/converter-tools");
      map = {
        "celsius-fahrenheit-converter": m.CelsiusFahrenheitConverter,
        "meters-feet-converter": m.MetersFeetConverter,
        "kilometers-miles-converter": m.KilometersMilesConverter,
        "kg-pounds-converter": m.KgPoundsConverter,
        "bytes-unit-converter": m.BytesUnitConverter,
        "hex-decimal-converter": m.HexDecimalConverter,
        "binary-decimal-converter": m.BinaryDecimalConverter,
        "rgb-hex-converter": m.RgbHexConverter,
        "json-to-csv": m.JsonToCsv,
        "csv-to-json": m.CsvToJson,
        "epoch-time-converter": m.EpochTimeConverter,
        "timezone-converter": m.TimezoneConverter,
        "reading-time-calculator": m.ReadingTimeCalculator,
        "roman-numeral-converter": m.RomanNumeralConverter,
        "number-to-words": m.NumberToWords,
      };
      break;
    }
    case "business": {
      const m = await import("./implementations/business-tools");
      map = {
        "invoice-generator": m.InvoiceGenerator,
        "credit-note-generator": m.CreditNoteGenerator,
        "purchase-order-generator": m.PurchaseOrderGenerator,
        "quote-generator": m.QuoteGenerator,
        "profit-margin-calculator": m.ProfitMarginCalculator,
        "break-even-calculator": m.BreakEvenCalculator,
        "roi-calculator": m.RoiCalculator,
        "hourly-rate-calculator": m.HourlyRateCalculator,
        "commission-calculator": m.CommissionCalculator,
        "markup-calculator": m.MarkupCalculator,
        "paystub-lite-generator": m.PaystubLiteGenerator,
        "receipt-lite-generator": m.ReceiptLiteGenerator,
        "business-loan-calculator": m.BusinessLoanCalculator,
        "invoice-due-date-calculator": m.InvoiceDueDateCalculator,
        "churn-impact-calculator": m.ChurnImpactCalculator,
      };
      break;
    }
  }
  groupCache.set(group, map);
  return map;
}

function ToolLoadingSkeleton() {
  return (
    <div
      className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-stone-200 bg-white p-8 shadow-card"
      aria-busy="true"
    >
      <div className="h-12 w-56 animate-pulse rounded-2xl bg-stone-200" />
      <div className="mt-4 h-4 w-40 animate-pulse rounded bg-stone-100" />
    </div>
  );
}

export function ToolImplView({ impl }: { impl: string }) {
  const group = IMPL_TO_GROUP[impl];
  const [Comp, setComp] = useState<ComponentType | null>(() => {
    if (!group) return null;
    return groupCache.get(group)?.[impl] ?? null;
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!group) return;
    const cached = groupCache.get(group)?.[impl];
    if (cached) {
      setComp(() => cached);
      setFailed(false);
      return;
    }

    let cancelled = false;
    setComp(null);
    setFailed(false);

    loadGroup(group)
      .then((map) => {
        if (cancelled) return;
        const found = map[impl];
        if (found) setComp(() => found);
        else setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [group, impl]);

  if (!group || failed) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        Unable to load tool module for <code>{impl}</code>. Please reload the page.
      </div>
    );
  }

  if (!Comp) return <ToolLoadingSkeleton />;
  return <Comp />;
}
