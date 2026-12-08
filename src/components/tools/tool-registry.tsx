"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

function ToolLoadingSkeleton() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-card sm:p-8" aria-busy="true">
      <div className="h-5 w-44 animate-pulse rounded-md bg-stone-200" />
      <div className="mt-6 h-36 w-full animate-pulse rounded-xl bg-stone-100" />
      <div className="mt-4 flex gap-3">
        <div className="h-10 w-32 animate-pulse rounded-xl bg-stone-200" />
        <div className="h-10 w-24 animate-pulse rounded-xl bg-stone-100" />
      </div>
    </div>
  );
}

function makeCategoryLoader(loader: () => Promise<Record<string, ComponentType>>) {
  return dynamic(
    async () => {
      const map = await loader();
      function CategoryToolRunner({ impl }: { impl: string }) {
        const Comp = map[impl];
        if (!Comp) {
          return (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Tool component not found for <code>{impl}</code>.
            </div>
          );
        }
        return <Comp />;
      }
      return { default: CategoryToolRunner };
    },
    { ssr: false, loading: () => <ToolLoadingSkeleton /> },
  );
}

const PdfLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/pdf-tools");
  const PdfToJpg = () => <m.PdfToImage ext="jpg" />;
  const PdfToPng = () => <m.PdfToImage ext="png" />;
  return {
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
});

const ImageLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/image-tools");
  return {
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
});

const SeoLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/seo-tools");
  return {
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
});

const DeveloperLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/developer-tools");
  return {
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
});

const TextLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/text-tools");
  return {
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
});

const CalculatorLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/calculator-tools");
  return {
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
});

const ConverterLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/converter-tools");
  return {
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
});

const BusinessLoader = makeCategoryLoader(async () => {
  const m = await import("./implementations/business-tools");
  return {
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
});

const IMPL_TO_GROUP: Record<string, ComponentType<{ impl: string }>> = {
  // PDF
  "pdf-merger": PdfLoader,
  "pdf-splitter": PdfLoader,
  "pdf-compressor": PdfLoader,
  "pdf-rotator": PdfLoader,
  "jpg-to-pdf": PdfLoader,
  "pdf-to-jpg": PdfLoader,
  "png-to-pdf": PdfLoader,
  "pdf-to-png": PdfLoader,
  "extract-pdf-text": PdfLoader,
  "pdf-metadata-viewer": PdfLoader,
  "pdf-encrypt": PdfLoader,
  "pdf-watermark": PdfLoader,
  "html-to-pdf": PdfLoader,
  "pdf-grayscale": PdfLoader,
  "pdf-page-extractor": PdfLoader,
  "compare-pdf-text": PdfLoader,
  "sign-pdf-stamp": PdfLoader,
  "webp-to-pdf": PdfLoader,
  "pdf-thumbnail-preview": PdfLoader,
  "pdf-invoice-append": PdfLoader,

  // Image
  "image-compressor": ImageLoader,
  "image-resizer": ImageLoader,
  "image-cropper": ImageLoader,
  "png-to-jpg": ImageLoader,
  "jpg-to-png": ImageLoader,
  "webp-converter": ImageLoader,
  "image-to-base64": ImageLoader,
  "base64-to-image": ImageLoader,
  "favicon-generator": ImageLoader,
  "image-flipper": ImageLoader,
  "image-rotator": ImageLoader,
  "color-pick-image": ImageLoader,
  "image-grayscale": ImageLoader,
  "rounded-image-mask": ImageLoader,
  "qr-code-generator": ImageLoader,

  // SEO
  "meta-tag-generator": SeoLoader,
  "open-graph-generator": SeoLoader,
  "slug-generator": SeoLoader,
  "keyword-density-checker": SeoLoader,
  "title-length-checker": SeoLoader,
  "meta-description-optimizer": SeoLoader,
  "robots-txt-generator": SeoLoader,
  "xml-sitemap-generator": SeoLoader,
  "schema-jsonld-faq": SeoLoader,
  "seo-url-checker": SeoLoader,
  "heading-analyzer": SeoLoader,
  "serp-snippet-preview": SeoLoader,
  "canonical-tag-generator": SeoLoader,
  "hreflang-generator": SeoLoader,
  "twitter-card-generator": SeoLoader,

  // Developer
  "json-formatter": DeveloperLoader,
  "json-minifier": DeveloperLoader,
  "xml-formatter": DeveloperLoader,
  "yaml-to-json": DeveloperLoader,
  "toml-to-json": DeveloperLoader,
  "css-minifier": DeveloperLoader,
  "base64-encoder": DeveloperLoader,
  "url-encoder": DeveloperLoader,
  "html-encoder": DeveloperLoader,
  "hash-generator": DeveloperLoader,
  "uuid-generator": DeveloperLoader,
  "regex-tester": DeveloperLoader,
  "jwt-decoder": DeveloperLoader,
  "timestamp-converter": DeveloperLoader,
  "cron-helper": DeveloperLoader,
  "diff-checker": DeveloperLoader,

  // Text
  "word-counter": TextLoader,
  "character-counter": TextLoader,
  "case-converter": TextLoader,
  "remove-line-breaks": TextLoader,
  "sort-lines-alpha": TextLoader,
  "duplicate-line-remover": TextLoader,
  "find-replace-text": TextLoader,
  "lorem-ipsum-generator": TextLoader,
  "text-to-slug": TextLoader,
  "alphabetize-list-tool": TextLoader,
  "reverse-text": TextLoader,
  "remove-extra-spaces": TextLoader,
  "extract-emails": TextLoader,
  "extract-urls": TextLoader,
  "paragraph-counter": TextLoader,

  // Calculators
  "bmi-calculator": CalculatorLoader,
  "loan-calculator": CalculatorLoader,
  "mortgage-calculator": CalculatorLoader,
  "tip-calculator": CalculatorLoader,
  "percentage-calculator": CalculatorLoader,
  "age-calculator": CalculatorLoader,
  "gpa-calculator": CalculatorLoader,
  "compound-interest-calculator": CalculatorLoader,
  "payroll-tax-estimator": CalculatorLoader,
  "discount-calculator": CalculatorLoader,
  "sales-tax-calculator": CalculatorLoader,
  "fuel-cost-calculator": CalculatorLoader,
  "grade-calculator": CalculatorLoader,
  "ovulation-estimator": CalculatorLoader,
  "calorie-estimator": CalculatorLoader,

  // Converters
  "celsius-fahrenheit-converter": ConverterLoader,
  "meters-feet-converter": ConverterLoader,
  "kilometers-miles-converter": ConverterLoader,
  "kg-pounds-converter": ConverterLoader,
  "bytes-unit-converter": ConverterLoader,
  "hex-decimal-converter": ConverterLoader,
  "binary-decimal-converter": ConverterLoader,
  "rgb-hex-converter": ConverterLoader,
  "json-to-csv": ConverterLoader,
  "csv-to-json": ConverterLoader,
  "epoch-time-converter": ConverterLoader,
  "timezone-converter": ConverterLoader,
  "reading-time-calculator": ConverterLoader,
  "roman-numeral-converter": ConverterLoader,
  "number-to-words": ConverterLoader,

  // Business
  "invoice-generator": BusinessLoader,
  "credit-note-generator": BusinessLoader,
  "purchase-order-generator": BusinessLoader,
  "quote-generator": BusinessLoader,
  "profit-margin-calculator": BusinessLoader,
  "break-even-calculator": BusinessLoader,
  "roi-calculator": BusinessLoader,
  "hourly-rate-calculator": BusinessLoader,
  "commission-calculator": BusinessLoader,
  "markup-calculator": BusinessLoader,
  "paystub-lite-generator": BusinessLoader,
  "receipt-lite-generator": BusinessLoader,
  "business-loan-calculator": BusinessLoader,
  "invoice-due-date-calculator": BusinessLoader,
  "churn-impact-calculator": BusinessLoader,
};

export function ToolImplView({ impl }: { impl: string }) {
  const Group = IMPL_TO_GROUP[impl];
  if (!Group) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        This tool UI is not mapped yet. Slug impl: <code>{impl}</code>
      </div>
    );
  }
  return <Group impl={impl} />;
}
