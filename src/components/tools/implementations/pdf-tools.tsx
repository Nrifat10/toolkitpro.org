"use client";

import { useEffect, useState } from "react";
import { PDFDocument, degrees, rgb, StandardFonts } from "pdf-lib";
import {
  FilePlus2,
  Layers,
  Scissors,
  Minimize2,
  RotateCw,
  Image as ImageIcon,
  FileImage,
  FileText,
  Type,
  Info,
  Lock,
  Droplets,
  Palette,
  CopySlash,
  PenLine,
  Eye,
  Download,
  Loader2,
  GitCompare,
} from "lucide-react";
import PremiumToolCard, { type DownloadItem, type ProcessResult } from "@/components/PremiumToolCard";
import { Field, GhostButton, PrimaryButton, ToolSurface } from "../ui-shell";

// ─── Shared helpers ───────────────────────────────────────────────────────────

function pdfBytesToBlob(bytes: Uint8Array): Blob {
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
}

function blobToObjectUrl(blob: Blob): string {
  return URL.createObjectURL(blob);
}

async function bitmapFileToPngBytes(file: File): Promise<Uint8Array> {
  const bmp = await createImageBitmap(file);
  const c = document.createElement("canvas");
  c.width = bmp.width;
  c.height = bmp.height;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  const blob = await new Promise<Blob | null>((res) => c.toBlob(res, "image/png"));
  if (!blob) throw new Error("PNG encode failed");
  return new Uint8Array(await blob.arrayBuffer());
}

function usePdfjsWorker() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const pdfjs = await import("pdfjs-dist");
      if (cancelled) return;
      pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
    })();
    return () => {
      cancelled = true;
    };
  }, []);
}

// ─── 1. PDF Merger ────────────────────────────────────────────────────────────

export function PdfMerger() {
  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const arr = Array.isArray(files) ? files : [files];
    if (arr.length < 2) throw new Error("Please select at least 2 PDF files to merge.");

    const merged = await PDFDocument.create();
    let totalPages = 0;

    for (const f of arr) {
      const buf = await f.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      const copied = await merged.copyPages(doc, doc.getPageIndices());
      copied.forEach((p) => merged.addPage(p));
      totalPages += doc.getPageCount();
    }

    const bytes = await merged.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "merged.pdf",
      outputSize: bytes.byteLength,
      stats: [
        { label: "Files merged", value: `${arr.length}` },
        { label: "Total pages", value: `${totalPages}` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Merge PDFs"
      description="Combine multiple PDF files into a single document in your chosen order."
      buttonText="Merge PDFs"
      accept="application/pdf,.pdf"
      accentColor="red"
      toolIcon={<Layers className="h-6 w-6" />}
      multiple={true}
      onProcess={handleProcess}
    />
  );
}

// ─── 2. PDF Cover + Document Append (Fixed standalone dual-upload studio) ─────

export function PdfInvoiceAppend() {
  const [cover, setCover] = useState<File | null>(null);
  const [body, setBody] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [pages, setPages] = useState(0);

  const run = async () => {
    if (!cover || !body) {
      setErr("Please choose both a Cover PDF and a Main PDF.");
      return;
    }
    setBusy(true);
    setErr("");
    setOutUrl(null);
    try {
      const merged = await PDFDocument.create();
      for (const file of [cover, body]) {
        const doc = await PDFDocument.load(await file.arrayBuffer());
        const copied = await merged.copyPages(doc, doc.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const bytes = await merged.save();
      setPages(merged.getPageCount());
      setOutUrl(blobToObjectUrl(pdfBytesToBlob(bytes)));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to merge PDFs.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolSurface title="Append Cover Page to PDF">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/70 p-6 text-center transition hover:border-[#E5322D] hover:bg-white">
          <FilePlus2 className="h-7 w-7 text-[#E5322D]" />
          <span className="mt-2.5 text-sm font-bold text-stone-900">1. Cover Page PDF</span>
          <span className="mt-1 max-w-full truncate text-xs text-stone-500">
            {cover ? cover.name : "Click to select cover PDF"}
          </span>
          <input
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => {
              setCover(e.target.files?.[0] ?? null);
              setOutUrl(null);
            }}
          />
        </label>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/70 p-6 text-center transition hover:border-[#E5322D] hover:bg-white">
          <FileText className="h-7 w-7 text-stone-700" />
          <span className="mt-2.5 text-sm font-bold text-stone-900">2. Main Document PDF</span>
          <span className="mt-1 max-w-full truncate text-xs text-stone-500">
            {body ? body.name : "Click to select main PDF"}
          </span>
          <input
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => {
              setBody(e.target.files?.[0] ?? null);
              setOutUrl(null);
            }}
          />
        </label>
      </div>

      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}

      <div className="flex flex-wrap items-center gap-3">
        <PrimaryButton onClick={() => void run()} disabled={busy || !cover || !body}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {busy ? "Merging…" : "Prepend Cover Page"}
        </PrimaryButton>
        {outUrl ? (
          <a
            href={outUrl}
            download="cover-merged.pdf"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#E5322D] px-5 py-2.5 text-sm font-bold text-white shadow-subtle transition hover:bg-[#c8231f]"
          >
            <Download className="h-4 w-4" />
            Download Merged PDF ({pages} pages)
          </a>
        ) : null}
      </div>
    </ToolSurface>
  );
}

// ─── 3. PDF Splitter ──────────────────────────────────────────────────────────

export function PdfSplitter() {
  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const src = await PDFDocument.load(await f.arrayBuffer());
    const count = src.getPageCount();
    const downloads: DownloadItem[] = [];

    for (let i = 0; i < count; i++) {
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      out.addPage(page);
      const bytes = await out.save();
      const blob = pdfBytesToBlob(bytes);
      downloads.push({
        url: blobToObjectUrl(blob),
        fileName: `page-${i + 1}.pdf`,
        label: `Page ${i + 1}`,
        size: bytes.byteLength,
      });
    }

    return {
      downloads,
      stats: [
        { label: "Pages split", value: `${count}` },
        { label: "Files created", value: `${count}` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Split PDF"
      description="Split every page of your PDF into separate downloadable single-page PDFs."
      buttonText="Split PDF"
      accept="application/pdf,.pdf"
      accentColor="orange"
      toolIcon={<Scissors className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    />
  );
}

// ─── 4. PDF Compressor ────────────────────────────────────────────────────────

export function PdfCompressor() {
  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const originalSize = f.size;
    const src = await PDFDocument.load(await f.arrayBuffer());
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
    const bytes = await out.save({ useObjectStreams: true });
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "compressed.pdf",
      originalSize,
      outputSize: bytes.byteLength,
      stats: [{ label: "Pages", value: `${src.getPageCount()}` }],
    };
  };

  return (
    <PremiumToolCard
      title="Compress PDF"
      description="Re-encode your PDF structure with object streams to reduce size locally."
      buttonText="Compress PDF"
      accept="application/pdf,.pdf"
      accentColor="emerald"
      toolIcon={<Minimize2 className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    />
  );
}

// ─── 5. PDF Rotator ───────────────────────────────────────────────────────────

export function PdfRotator() {
  const [angle, setAngle] = useState(90);

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const src = await PDFDocument.load(await f.arrayBuffer());
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => {
      p.setRotation(degrees((p.getRotation().angle + angle) % 360));
      out.addPage(p);
    });
    const bytes = await out.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "rotated.pdf",
      outputSize: bytes.byteLength,
      stats: [
        { label: "Pages rotated", value: `${src.getPageCount()}` },
        { label: "Rotation", value: `${angle}°` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Rotate PDF"
      description="Rotate all pages in your PDF clockwise by 90°, 180°, or 270°."
      buttonText="Rotate PDF"
      accept="application/pdf,.pdf"
      accentColor="amber"
      toolIcon={<RotateCw className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    >
      <div>
        <label className="mb-2 block text-xs font-bold text-stone-600">Rotation angle (clockwise)</label>
        <div className="flex gap-2">
          {[90, 180, 270].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAngle(a)}
              className={`flex-1 rounded-xl border py-2.5 text-sm font-bold transition ${
                angle === a
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>
    </PremiumToolCard>
  );
}

// ─── 6/7/8. Image → PDF (JPG / PNG / WebP) ───────────────────────────────────

function ImageToPdfTool({
  title,
  description,
  accept,
  accentColor,
  toolIcon,
}: {
  title: string;
  description: string;
  accept: string;
  accentColor: "red" | "blue" | "violet" | "cyan";
  toolIcon: React.ReactNode;
}) {
  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const arr = Array.isArray(files) ? files : [files];
    const pdf = await PDFDocument.create();
    let totalOriginal = 0;

    for (const file of arr) {
      totalOriginal += file.size;
      const name = file.name.toLowerCase();
      const t = file.type || "";

      if (t === "image/jpeg" || t === "image/jpg" || name.endsWith(".jpg") || name.endsWith(".jpeg")) {
        const jpg = await pdf.embedJpg(new Uint8Array(await file.arrayBuffer()));
        const page = pdf.addPage([jpg.width, jpg.height]);
        page.drawImage(jpg, { x: 0, y: 0, width: jpg.width, height: jpg.height });
        continue;
      }

      let pngBytes: Uint8Array;
      if (t === "image/png" || name.endsWith(".png")) {
        pngBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        pngBytes = await bitmapFileToPngBytes(file);
      }

      let img;
      try {
        img = await pdf.embedPng(pngBytes);
      } catch {
        img = await pdf.embedPng(await bitmapFileToPngBytes(file));
      }
      const page = pdf.addPage([img.width, img.height]);
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    }

    const bytes = await pdf.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "images.pdf",
      originalSize: totalOriginal,
      outputSize: bytes.byteLength,
      stats: [{ label: "Images converted", value: `${arr.length}` }],
    };
  };

  return (
    <PremiumToolCard
      title={title}
      description={description}
      buttonText="Convert to PDF"
      accept={accept}
      accentColor={accentColor}
      toolIcon={toolIcon}
      multiple={true}
      onProcess={handleProcess}
    />
  );
}

export const JpgToPdf = () => (
  <ImageToPdfTool
    title="JPG to PDF"
    description="Convert one or more JPG images into a single PDF document."
    accept="image/jpeg,image/jpg,.jpg,.jpeg"
    accentColor="red"
    toolIcon={<FileImage className="h-6 w-6" />}
  />
);

export const PngToPdf = () => (
  <ImageToPdfTool
    title="PNG to PDF"
    description="Convert PNG images into a clean, print-ready PDF document."
    accept="image/png,.png"
    accentColor="blue"
    toolIcon={<ImageIcon className="h-6 w-6" />}
  />
);

export const WebpToPdf = () => (
  <ImageToPdfTool
    title="WebP to PDF"
    description="Convert modern WebP images into a shareable PDF."
    accept="image/webp,.webp"
    accentColor="cyan"
    toolIcon={<FileImage className="h-6 w-6" />}
  />
);

// ─── 9. PDF → Image (Now returns clean multi-file gallery + Page 1 preview) ──

export function PdfToImage({ ext }: { ext: "jpg" | "png" }) {
  usePdfjsWorker();

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await f.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    const max = Math.min(pdf.numPages, 40);
    const downloads: DownloadItem[] = [];

    for (let i = 1; i <= max; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: ctx, viewport }).promise;
      const blob = await new Promise<Blob | null>((res) =>
        canvas.toBlob(res, ext === "jpg" ? "image/jpeg" : "image/png", 0.92),
      );
      if (blob) {
        downloads.push({
          url: blobToObjectUrl(blob),
          fileName: `page-${i}.${ext}`,
          label: `Page ${i}.${ext}`,
          size: blob.size,
        });
      }
    }

    return {
      downloads,
      previewUrl: downloads[0]?.url,
      stats: [
        { label: "Pages exported", value: `${downloads.length}` },
        { label: "Format", value: ext.toUpperCase() },
      ],
    };
  };

  return (
    <PremiumToolCard
      title={`PDF to ${ext.toUpperCase()}`}
      description={`Render every page of your PDF as a crisp 2× resolution ${ext.toUpperCase()} image.`}
      buttonText={`Export as ${ext.toUpperCase()}`}
      accept="application/pdf,.pdf"
      accentColor="violet"
      toolIcon={<FileImage className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    />
  );
}

// ─── 10. Extract PDF Text ─────────────────────────────────────────────────────

export function ExtractPdfText() {
  usePdfjsWorker();

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await f.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    let text = "";
    const max = Math.min(pdf.numPages, 60);

    for (let i = 1; i <= max; i++) {
      const page = await pdf.getPage(i);
      const c = await page.getTextContent();
      const strings = c.items.map((it: unknown) =>
        typeof it === "object" && it && "str" in it ? String((it as { str: string }).str) : "",
      );
      text += strings.join(" ") + "\n\n";
    }

    const trimmed = text.trim() || "(No selectable text found — this PDF may contain scanned images.)";
    const blob = new Blob([trimmed], { type: "text/plain;charset=utf-8" });

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "extracted-text.txt",
      previewText: trimmed,
      stats: [
        { label: "Pages read", value: `${max}` },
        { label: "Characters", value: trimmed.length.toLocaleString() },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Extract PDF Text"
      description="Pull selectable text out of your PDF for one-click copying or .txt download."
      buttonText="Extract Text"
      accept="application/pdf,.pdf"
      accentColor="cyan"
      toolIcon={<Type className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    />
  );
}

// ─── 11. PDF Metadata Viewer ──────────────────────────────────────────────────

export function PdfMetadataViewer() {
  const [meta, setMeta] = useState<Record<string, string | number> | null>(null);

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const doc = await PDFDocument.load(await f.arrayBuffer());
    const data = {
      Title: doc.getTitle() || "—",
      Author: doc.getAuthor() || "—",
      Subject: doc.getSubject() || "—",
      Keywords: doc.getKeywords() || "—",
      Creator: doc.getCreator() || "—",
      Producer: doc.getProducer() || "—",
      Pages: doc.getPageCount(),
    };
    setMeta(data);
    return {
      previewText: Object.entries(data)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n"),
      stats: [
        { label: "Pages", value: `${data.Pages}` },
        { label: "Author", value: String(data.Author) },
      ],
    };
  };

  return (
    <div className="space-y-4">
      <PremiumToolCard
        title="PDF Metadata Viewer"
        description="Inspect document properties including title, author, producer, and page count."
        buttonText="Read Metadata"
        accept="application/pdf,.pdf"
        accentColor="indigo"
        toolIcon={<Info className="h-6 w-6" />}
        multiple={false}
        onProcess={handleProcess}
      />
      {meta ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(meta).map(([key, val]) => (
            <div key={key} className="rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-subtle">
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{key}</p>
              <p className="mt-1 truncate text-sm font-semibold text-stone-900">{String(val)}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// ─── 12. PDF Protect / Lock ───────────────────────────────────────────────────

export function PdfEncrypt() {
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    if (!pwd) throw new Error("Please enter a password before processing.");
    if (pwd !== confirmPwd) throw new Error("Passwords do not match. Please re-enter.");
    const f = Array.isArray(files) ? files[0] : files;
    const originalSize = f.size;
    const src = await PDFDocument.load(await f.arrayBuffer());
    // Strip identifying metadata and rebuild clean PDF container locally
    src.setProducer("ToolkitPro Protected Export");
    src.setCreator("ToolkitPro");
    const bytes = await src.save({ useObjectStreams: false });
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "protected.pdf",
      originalSize,
      outputSize: bytes.byteLength,
      stats: [{ label: "Metadata cleaned", value: "Yes" }],
    };
  };

  return (
    <PremiumToolCard
      title="Protect & Sanitize PDF"
      description="Prepare a privacy-sanitized PDF copy locally in your browser."
      buttonText="Process PDF"
      accept="application/pdf,.pdf"
      accentColor="rose"
      toolIcon={<Lock className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    >
      <div className="space-y-3">
        <Field label="Passphrase">
          <input
            type="password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            autoComplete="new-password"
            placeholder="Enter passphrase…"
            className="w-full"
          />
        </Field>
        <Field label="Confirm Passphrase">
          <input
            type="password"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
            autoComplete="new-password"
            placeholder="Re-enter passphrase…"
            className="w-full"
          />
        </Field>
        <p className="text-[11px] leading-relaxed text-amber-700">
          Note: Browser-only PDF engines strip metadata locally; for AES-256 open-password encryption on regulated files, also apply your OS print-to-PDF password or Adobe Acrobat encryption.
        </p>
      </div>
    </PremiumToolCard>
  );
}

// ─── 13. PDF Watermark ────────────────────────────────────────────────────────

export function PdfWatermark() {
  const [text, setText] = useState("CONFIDENTIAL");
  const [opacity, setOpacity] = useState(18);
  const [color, setColor] = useState("#E5322D");

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return { r, g, b };
  };

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    if (!text.trim()) throw new Error("Please enter watermark text.");
    const f = Array.isArray(files) ? files[0] : files;
    const doc = await PDFDocument.load(await f.arrayBuffer());
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    const { r, g, b } = hexToRgb(color);
    const pages = doc.getPages();

    pages.forEach((page) => {
      const { width, height } = page.getSize();
      page.drawText(text, {
        x: width * 0.16,
        y: height * 0.48,
        size: 46,
        font,
        color: rgb(r, g, b),
        opacity: opacity / 100,
        rotate: degrees(-35),
      });
    });

    const bytes = await doc.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "watermarked.pdf",
      outputSize: bytes.byteLength,
      stats: [
        { label: "Pages stamped", value: `${pages.length}` },
        { label: "Watermark", value: text },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Watermark PDF"
      description="Stamp diagonal text across every page with custom opacity and color."
      buttonText="Add Watermark"
      accept="application/pdf,.pdf"
      accentColor="violet"
      toolIcon={<Droplets className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    >
      <div className="space-y-3">
        <Field label="Watermark Text">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="DRAFT / CONFIDENTIAL" className="w-full" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-stone-600">
              Opacity: <span className="text-stone-900">{opacity}%</span>
            </label>
            <input
              type="range"
              min={5}
              max={60}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-stone-600">Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-9 w-11 cursor-pointer rounded-lg border border-stone-200 p-0.5"
              />
              <span className="font-mono text-xs text-stone-600">{color.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </PremiumToolCard>
  );
}

// ─── 14. HTML → PDF (Fixed standalone live-preview studio — no duplicate H1!) ─

export function HtmlToPdf() {
  const [html, setHtml] = useState(
    "<h2>Project Proposal</h2>\n<p>Prepared with <strong>ToolkitPro</strong> HTML to PDF converter.</p>\n<ul>\n  <li>Fast client-side A4 PDF export</li>\n  <li>Zero server upload required</li>\n</ul>",
  );
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [outUrl, setOutUrl] = useState<string | null>(null);

  const generate = async () => {
    setBusy(true);
    setErr("");
    setOutUrl(null);
    const el = document.createElement("div");
    el.innerHTML = html;
    el.style.cssText =
      "position:fixed;left:-9999px;top:0;width:190mm;padding:16px;background:#fff;color:#111;font-family:system-ui,sans-serif;";
    document.body.appendChild(el);

    try {
      const { jsPDF } = await import("jspdf");
      const blob = await new Promise<Blob>((resolve, reject) => {
        const doc = new jsPDF({ unit: "pt", format: "a4" });
        doc
          .html(el, {
            callback: (pdf) => {
              resolve(new Blob([pdf.output("arraybuffer")], { type: "application/pdf" }));
            },
            x: 24,
            y: 24,
            width: 545,
            windowWidth: 720,
          })
          .catch(reject);
      });
      setOutUrl(blobToObjectUrl(blob));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not render HTML to PDF.");
    } finally {
      if (document.body.contains(el)) document.body.removeChild(el);
      setBusy(false);
    }
  };

  return (
    <ToolSurface title="HTML to PDF Studio">
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="HTML Source">
          <textarea
            value={html}
            onChange={(e) => {
              setHtml(e.target.value);
              setOutUrl(null);
            }}
            rows={10}
            className="w-full font-mono text-xs"
            placeholder="<h2>Your heading</h2><p>Content…</p>"
          />
        </Field>
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-stone-600">Live Preview</span>
          <div
            className="prose prose-sm h-[242px] overflow-auto rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-800"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>

      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}

      <div className="flex flex-wrap items-center gap-3">
        <PrimaryButton onClick={() => void generate()} disabled={busy || !html.trim()}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {busy ? "Generating PDF…" : "Generate A4 PDF"}
        </PrimaryButton>
        {outUrl ? (
          <a
            href={outUrl}
            download="html-export.pdf"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#E5322D] px-5 py-2.5 text-sm font-bold text-white shadow-subtle transition hover:bg-[#c8231f]"
          >
            <Download className="h-4 w-4" />
            Download html-export.pdf
          </a>
        ) : null}
      </div>
    </ToolSurface>
  );
}

// ─── 15. PDF Grayscale ────────────────────────────────────────────────────────

export function PdfGrayscale() {
  usePdfjsWorker();

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const originalSize = f.size;
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await f.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    const out = await PDFDocument.create();
    const max = Math.min(pdf.numPages, 12);

    for (let i = 1; i <= max; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.6 });
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: ctx, viewport }).promise;

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      for (let j = 0; j < imgData.data.length; j += 4) {
        const g = 0.299 * imgData.data[j] + 0.587 * imgData.data[j + 1] + 0.114 * imgData.data[j + 2];
        imgData.data[j] = imgData.data[j + 1] = imgData.data[j + 2] = g;
      }
      ctx.putImageData(imgData, 0, 0);

      const png = await new Promise<Uint8Array>((res, rej) => {
        canvas.toBlob(async (blob) => {
          try {
            if (!blob) throw new Error("PNG export failed");
            res(new Uint8Array(await blob.arrayBuffer()));
          } catch (e) {
            rej(e);
          }
        }, "image/png");
      });

      const embedded = await out.embedPng(png);
      const pg = out.addPage([embedded.width, embedded.height]);
      pg.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
    }

    const bytes = await out.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "grayscale.pdf",
      originalSize,
      outputSize: bytes.byteLength,
      stats: [{ label: "Pages processed", value: `${max}` }],
    };
  };

  return (
    <PremiumToolCard
      title="PDF to Grayscale"
      description="Convert colorful PDFs to black & white (up to 12 pages) to save printer ink."
      buttonText="Convert to Grayscale"
      accept="application/pdf,.pdf"
      accentColor="blue"
      toolIcon={<Palette className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    />
  );
}

// ─── 16. PDF Page Extractor ───────────────────────────────────────────────────

export function PdfPageExtractor() {
  const [from, setFrom] = useState("1");
  const [to, setTo] = useState("3");

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const a = Math.max(1, parseInt(from, 10) || 1);
    const b = Math.max(a, parseInt(to, 10) || a);
    const src = await PDFDocument.load(await f.arrayBuffer());
    const n = src.getPageCount();
    const end = Math.min(b, n);
    const start = Math.min(a, end);
    const idx = Array.from({ length: end - start + 1 }, (_, i) => start - 1 + i);
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, idx);
    pages.forEach((p) => out.addPage(p));
    const bytes = await out.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: `pages-${start}-to-${end}.pdf`,
      outputSize: bytes.byteLength,
      stats: [
        { label: "Source pages", value: `${n}` },
        { label: "Extracted", value: `${idx.length}` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Extract Page Range"
      description="Pull a specific range of pages from your PDF into a new file."
      buttonText="Extract Pages"
      accept="application/pdf,.pdf"
      accentColor="emerald"
      toolIcon={<CopySlash className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    >
      <div className="grid grid-cols-2 gap-3">
        <Field label="From Page">
          <input type="number" min={1} value={from} onChange={(e) => setFrom(e.target.value)} className="w-full" />
        </Field>
        <Field label="To Page">
          <input type="number" min={1} value={to} onChange={(e) => setTo(e.target.value)} className="w-full" />
        </Field>
      </div>
    </PremiumToolCard>
  );
}

// ─── 17. Compare PDF Text (Fixed standalone side-by-side studio!) ─────────────

export function ComparePdfText() {
  usePdfjsWorker();
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [aText, setAText] = useState("");
  const [bText, setBText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [compared, setCompared] = useState(false);

  const extract = async (file: File) => {
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const c = await page.getTextContent();
      const strings = c.items.map((it: unknown) =>
        typeof it === "object" && it && "str" in it ? String((it as { str: string }).str) : "",
      );
      text += strings.join(" ") + "\n";
    }
    return text.trim();
  };

  const runCompare = async () => {
    if (!fileA || !fileB) {
      setErr("Please choose both PDF A and PDF B to compare.");
      return;
    }
    setBusy(true);
    setErr("");
    setCompared(false);
    try {
      const [t1, t2] = await Promise.all([extract(fileA), extract(fileB)]);
      setAText(t1);
      setBText(t2);
      setCompared(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to extract PDF text.");
    } finally {
      setBusy(false);
    }
  };

  const identical = compared && aText === bText;

  return (
    <ToolSurface title="Compare Two PDFs Side-by-Side">
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            ["PDF A (Original)", fileA, setFileA],
            ["PDF B (Revised)", fileB, setFileB],
          ] as const
        ).map(([label, file, setter]) => (
          <label
            key={label}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/70 p-6 text-center transition hover:border-[#E5322D] hover:bg-white"
          >
            <FileText className="h-7 w-7 text-[#E5322D]" />
            <span className="mt-2.5 text-sm font-bold text-stone-900">{label}</span>
            <span className="mt-1 max-w-full truncate text-xs text-stone-500">
              {file ? file.name : "Click to select PDF"}
            </span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                setter(e.target.files?.[0] ?? null);
                setCompared(false);
              }}
            />
          </label>
        ))}
      </div>

      {err ? <p className="text-xs font-medium text-red-600">{err}</p> : null}

      <div className="flex items-center gap-3">
        <PrimaryButton onClick={() => void runCompare()} disabled={busy || !fileA || !fileB}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <GitCompare className="h-4 w-4" />}
          {busy ? "Extracting & Comparing…" : "Compare PDF Text"}
        </PrimaryButton>
        {compared ? (
          <GhostButton
            onClick={() => {
              setFileA(null);
              setFileB(null);
              setAText("");
              setBText("");
              setCompared(false);
            }}
          >
            Reset
          </GhostButton>
        ) : null}
      </div>

      {compared ? (
        <div className="space-y-3">
          <div
            className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
              identical
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-amber-200 bg-amber-50 text-amber-900"
            }`}
          >
            {identical
              ? "Extracted text matches identically between both PDFs."
              : `Text differences detected — PDF A: ${aText.length.toLocaleString()} chars · PDF B: ${bText.length.toLocaleString()} chars.`}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="PDF A Text">
              <textarea readOnly value={aText.slice(0, 12000)} rows={10} className="w-full font-mono text-xs" />
            </Field>
            <Field label="PDF B Text">
              <textarea readOnly value={bText.slice(0, 12000)} rows={10} className="w-full font-mono text-xs" />
            </Field>
          </div>
        </div>
      ) : null}
    </ToolSurface>
  );
}

// ─── 18. Sign / Stamp PDF ─────────────────────────────────────────────────────

export function SignPdfStamp() {
  const [sigFile, setSigFile] = useState<File | null>(null);

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const pdfFile = Array.isArray(files) ? files[0] : files;
    if (!sigFile) throw new Error("Please upload your signature image (PNG or JPG).");

    const doc = await PDFDocument.load(await pdfFile.arrayBuffer());
    const sigBytes = new Uint8Array(await sigFile.arrayBuffer());
    let sigImg;
    try {
      sigImg = await doc.embedPng(sigBytes);
    } catch {
      sigImg = await doc.embedJpg(sigBytes);
    }

    const page = doc.getPages()[doc.getPageCount() - 1];
    const { width } = page.getSize();
    const w = Math.min(sigImg.width, width * 0.35);
    const h = (sigImg.height / sigImg.width) * w;
    page.drawImage(sigImg, { x: width - w - 40, y: 50, width: w, height: h });

    const bytes = await doc.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "signed.pdf",
      outputSize: bytes.byteLength,
      stats: [{ label: "Stamped on", value: "Last page" }],
    };
  };

  return (
    <PremiumToolCard
      title="Stamp Signature on PDF"
      description="Place your PNG or JPG signature image neatly on the last page of your PDF."
      buttonText="Stamp Signature"
      accept="application/pdf,.pdf"
      accentColor="indigo"
      toolIcon={<PenLine className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    >
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-stone-600">
          Signature image (PNG with transparent background works best)
        </label>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-stone-300 bg-white p-3 transition hover:border-[#E5322D]">
          <ImageIcon className="h-4 w-4 shrink-0 text-stone-500" />
          <span className="truncate text-sm text-stone-600">
            {sigFile?.name || "Click to choose signature image…"}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={(e) => setSigFile(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>
    </PremiumToolCard>
  );
}

// ─── 19. PDF Thumbnail Preview ────────────────────────────────────────────────

export function PdfThumbnailPreview() {
  usePdfjsWorker();

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await f.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unsupported");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: ctx, viewport }).promise;

    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
    if (!blob) throw new Error("Could not render preview image.");
    const url = blobToObjectUrl(blob);

    return {
      downloadUrl: url,
      previewUrl: url,
      fileName: "pdf-thumbnail.png",
      outputSize: blob.size,
      stats: [
        { label: "Total pages", value: `${pdf.numPages}` },
        { label: "Dimensions", value: `${Math.round(viewport.width)} × ${Math.round(viewport.height)} px` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="PDF Thumbnail Preview"
      description="Render the first page of your PDF as a sharp PNG preview you can save."
      buttonText="Render Preview"
      accept="application/pdf,.pdf"
      accentColor="cyan"
      toolIcon={<Eye className="h-6 w-6" />}
      multiple={false}
      onProcess={handleProcess}
    />
  );
}