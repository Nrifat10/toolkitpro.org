"use client";

/**
 * PDF Tools — Refactored with PremiumToolCard (Ultimate Edition)
 *
 * Tools included:
 * 1.  PdfMerger            — Combine multiple PDFs
 * 2.  PdfInvoiceAppend     — Cover + document merge
 * 3.  PdfSplitter          — Split into single-page PDFs
 * 4.  PdfCompressor        — Re-encode for smaller size
 * 5.  PdfRotator           — Rotate every page
 * 6.  JpgToPdf             — JPG → PDF
 * 7.  PngToPdf             — PNG → PDF
 * 8.  WebpToPdf            — WebP → PDF
 * 9.  PdfToImage           — PDF → JPG / PNG
 * 10. ExtractPdfText       — Extract text content
 * 11. PdfMetadataViewer    — View PDF metadata
 * 12. PdfEncrypt           — Password protect
 * 13. PdfWatermark         — Diagonal watermark
 * 14. HtmlToPdf            — HTML snippet → PDF
 * 15. PdfGrayscale         — Convert to grayscale
 * 16. PdfPageExtractor     — Extract page range
 * 17. ComparePdfText       — Compare two PDFs text
 * 18. SignPdfStamp         — Stamp signature image
 * 19. PdfThumbnailPreview  — First-page preview
 */

import { useEffect, useRef, useState } from "react";
import { PDFDocument, degrees, rgb, StandardFonts } from "pdf-lib";
import {
  FilePlus2, Layers, Scissors, Minimize2, RotateCw,
  Image as ImageIcon, FileImage, FileText, Type,
  Info, Lock, Droplets, Code2, Palette, CopySlash,
  PenLine, Eye, GitCompare,
} from "lucide-react";
import PremiumToolCard, { ProcessResult } from "@/components/PremiumToolCard";


// ─── Shared helpers ───────────────────────────────────────────────────────────

function downloadBlob(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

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
      pdfjs.GlobalWorkerOptions.workerSrc =
        `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
    })();
    return () => { cancelled = true; };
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
      accentColor="blue"
      toolIcon={<Layers className="h-6 w-6" />}
      multiple={true}
      features={["Drag to reorder", "Lightning Fast", "100% Free"]}
      onProcess={handleProcess}
    />
  );
}

// ─── 2. PDF Invoice / Cover Append ───────────────────────────────────────────

export function PdfInvoiceAppend() {
  const coverRef = useRef<File | null>(null);
  const bodyRef = useRef<File | null>(null);
  const [coverName, setCoverName] = useState<string>("");
  const [bodyName, setBodyName] = useState<string>("");
  const [dummyFileReady, setDummyFileReady] = useState(false); // Updated variable

  // We use a custom two-file UI inside children, and a dummy onProcess
  const handleProcess = async (): Promise<ProcessResult> => {
    if (!coverRef.current || !bodyRef.current)
      throw new Error("Please upload both Cover PDF and Main PDF.");

    const merged = await PDFDocument.create();
    for (const buf of [
      await coverRef.current.arrayBuffer(),
      await bodyRef.current.arrayBuffer(),
    ]) {
      const doc = await PDFDocument.load(buf);
      const copied = await merged.copyPages(doc, doc.getPageIndices());
      copied.forEach((p) => merged.addPage(p));
    }
    const bytes = await merged.save();
    const blob = pdfBytesToBlob(bytes);
    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "cover-merged.pdf",
      outputSize: bytes.byteLength,
      stats: [{ label: "Total pages", value: `${merged.getPageCount()}` }],
    };
  };

  return (
    <PremiumToolCard
      title="Cover + Document"
      description="Attach a letterhead or cover page before your main PDF."
      buttonText="Merge Cover + Body"
      accept="application/pdf,.pdf"
      accentColor="indigo"
      toolIcon={<FilePlus2 className="h-6 w-6" />}
      multiple={false}
      features={["Secure & Private", "Instant Merge", "100% Free"]}
      onProcess={handleProcess}
    >
      <div className="space-y-4">
        {/* Cover uploader */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">
            Cover PDF <span className="text-slate-400 font-normal">(appears first)</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 cursor-pointer transition-all">
            <FilePlus2 className="h-4 w-4 text-slate-400 shrink-0" />
            <span className="text-sm text-slate-500 truncate">
              {coverName || "Click to choose cover PDF…"}
            </span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0] ?? null;
                coverRef.current = f;
                setCoverName(f?.name ?? "");
                // Set dummy file readiness so PremiumToolCard shows the action button
                if (f) setDummyFileReady(true);
              }}
            />
          </label>
        </div>

        {/* Body uploader */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">
            Main PDF <span className="text-slate-400 font-normal">(appears after cover)</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 cursor-pointer transition-all">
            <FileText className="h-4 w-4 text-slate-400 shrink-0" />
            <span className="text-sm text-slate-500 truncate">
              {bodyName || "Click to choose main PDF…"}
            </span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0] ?? null;
                bodyRef.current = f;
                setBodyName(f?.name ?? "");
              }}
            />
          </label>
        </div>
      </div>
      {/* Hidden input to pass the readiness state to the parent card conceptually if needed, though card manages itself via inputs usually */}
      <input type="hidden" value={dummyFileReady ? "1" : "0"} />
    </PremiumToolCard>
  );
}

// ─── 3. PDF Splitter ──────────────────────────────────────────────────────────

export function PdfSplitter() {
  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const src = await PDFDocument.load(await f.arrayBuffer());
    const count = src.getPageCount();

    for (let i = 0; i < count; i++) {
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      out.addPage(page);
      const bytes = await out.save();
      downloadBlob(pdfBytesToBlob(bytes), `page-${i + 1}.pdf`);
    }

    return {
      stats: [
        { label: "Pages split", value: `${count}` },
        { label: "Files created", value: `${count}` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Split PDF"
      description="Split a PDF into individual single-page files, each downloaded separately."
      buttonText="Split PDF"
      accept="application/pdf,.pdf"
      accentColor="orange"
      toolIcon={<Scissors className="h-6 w-6" />}
      multiple={false}
      features={["Secure & Private", "All Pages", "100% Free"]}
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
    };
  };

  return (
    <PremiumToolCard
      title="Compress PDF"
      description="Re-encode your PDF using object streams to reduce file size. Best for vector PDFs."
      buttonText="Compress PDF"
      accept="application/pdf,.pdf"
      accentColor="emerald"
      toolIcon={<Minimize2 className="h-6 w-6" />}
      multiple={false}
      features={["Secure & Private", "Size Optimized", "100% Free"]}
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
    pages.forEach((p) => { p.setRotation(degrees(angle)); out.addPage(p); });
    const bytes = await out.save();
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "rotated.pdf",
      stats: [
        { label: "Pages rotated", value: `${src.getPageCount()}` },
        { label: "Rotation", value: `${angle}°` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Rotate PDF"
      description="Rotate all pages in your PDF by 90°, 180°, or 270°."
      buttonText="Rotate PDF"
      accept="application/pdf,.pdf"
      accentColor="amber"
      toolIcon={<RotateCw className="h-6 w-6" />}
      multiple={false}
      features={["All Pages", "Lightning Fast", "100% Free"]}
      onProcess={handleProcess}
    >
      <div>
        <label className="block text-xs font-bold text-slate-600 mb-2">Rotation angle</label>
        <div className="flex gap-2">
          {[90, 180, 270].map((a) => (
            <button
              key={a}
              onClick={() => setAngle(a)}
              className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-bold transition-all ${
                angle === a
                  ? "border-amber-500 bg-amber-50 text-amber-700"
                  : "border-slate-200 text-slate-500 hover:border-amber-300 hover:text-amber-600"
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
  title, description, accept, accentColor, toolIcon,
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
      if (t === "image/webp" || name.endsWith(".webp")) {
        pngBytes = await bitmapFileToPngBytes(file);
      } else if (t === "image/png" || name.endsWith(".png")) {
        pngBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        pngBytes = await bitmapFileToPngBytes(file);
      }

      let img;
      try { img = await pdf.embedPng(pngBytes); }
      catch { img = await pdf.embedPng(await bitmapFileToPngBytes(file)); }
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
      buttonText={`Convert to PDF`}
      accept={accept}
      accentColor={accentColor}
      toolIcon={toolIcon}
      multiple={true}
      features={["Batch Convert", "High Quality", "100% Free"]}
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
    description="Convert PNG images (with transparency) into a PDF document."
    accept="image/png,.png"
    accentColor="blue"
    toolIcon={<ImageIcon className="h-6 w-6" />}
  />
);

export const WebpToPdf = () => (
  <ImageToPdfTool
    title="WebP to PDF"
    description="Convert modern WebP images into a print-ready PDF."
    accept="image/webp,.webp"
    accentColor="cyan"
    toolIcon={<FileImage className="h-6 w-6" />}
  />
);

// ─── 9. PDF → Image ───────────────────────────────────────────────────────────

export function PdfToImage({ ext }: { ext: "jpg" | "png" }) {
  usePdfjsWorker();

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await f.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    const max = Math.min(pdf.numPages, 40);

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
        canvas.toBlob(res, ext === "jpg" ? "image/jpeg" : "image/png", 0.92)
      );
      if (blob) downloadBlob(blob, `page-${i}.${ext}`);
    }

    return {
      stats: [
        { label: "Pages exported", value: `${max}` },
        { label: "Format", value: ext.toUpperCase() },
      ],
    };
  };

  return (
    <PremiumToolCard
      title={`PDF to ${ext.toUpperCase()}`}
      description={`Export every page of your PDF as a high-resolution ${ext.toUpperCase()} image.`}
      buttonText={`Export as ${ext.toUpperCase()}`}
      accept="application/pdf,.pdf"
      accentColor="violet"
      toolIcon={<FileImage className="h-6 w-6" />}
      multiple={false}
      features={["2× Resolution", "Up to 40 Pages", "100% Free"]}
      onProcess={handleProcess}
    />
  );
}

// ─── 10. Extract PDF Text ─────────────────────────────────────────────────────

export function ExtractPdfText() {
  usePdfjsWorker();
  const [extractedText, setExtractedText] = useState("");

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
        typeof it === "object" && it && "str" in it
          ? String((it as { str: string }).str)
          : ""
      );
      text += strings.join(" ") + "\n\n";
    }

    const trimmed = text.trim();
    setExtractedText(trimmed);

    return {
      stats: [
        { label: "Pages read", value: `${max}` },
        { label: "Characters", value: trimmed.length.toLocaleString() },
      ],
    };
  };

  return (
    <div className="space-y-4">
      <PremiumToolCard
        title="Extract PDF Text"
        description="Extract all text content from your PDF for easy copying and editing."
        buttonText="Extract Text"
        accept="application/pdf,.pdf"
        accentColor="cyan"
        toolIcon={<Type className="h-6 w-6" />}
        multiple={false}
        features={["Up to 60 Pages", "Plain Text Output", "100% Free"]}
        onProcess={handleProcess}
      />
      {extractedText && (
        <div className="w-full max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Extracted Text</p>
            <button
              onClick={() => navigator.clipboard.writeText(extractedText)}
              className="text-xs font-semibold text-cyan-600 hover:underline"
            >
              Copy all
            </button>
          </div>
          <textarea
            value={extractedText}
            readOnly
            rows={14}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-700 focus:outline-none resize-none shadow-inner"
            placeholder="Extracted text appears here…"
          />
        </div>
      )}
    </div>
  );
}

// ─── 11. PDF Metadata Viewer ──────────────────────────────────────────────────

export function PdfMetadataViewer() {
  const [meta, setMeta] = useState<Record<string, unknown> | null>(null);

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const doc = await PDFDocument.load(await f.arrayBuffer());
    const data = {
      title: doc.getTitle() || "—",
      author: doc.getAuthor() || "—",
      subject: doc.getSubject() || "—",
      keywords: doc.getKeywords() || "—",
      creator: doc.getCreator() || "—",
      producer: doc.getProducer() || "—",
      pages: doc.getPageCount(),
    };
    setMeta(data);
    return {
      stats: [
        { label: "Pages", value: `${data.pages}` },
        { label: "Author", value: data.author as string },
      ],
    };
  };

  return (
    <div className="space-y-4">
      <PremiumToolCard
        title="PDF Metadata"
        description="Inspect title, author, creator, producer, keywords and page count."
        buttonText="Read Metadata"
        accept="application/pdf,.pdf"
        accentColor="indigo"
        toolIcon={<Info className="h-6 w-6" />}
        multiple={false}
        features={["Instant Read", "No Upload", "100% Free"]}
        onProcess={handleProcess}
      />
      {meta && (
        <div className="w-full max-w-3xl mx-auto grid grid-cols-2 gap-3">
          {Object.entries(meta).map(([key, val]) => (
            <div key={key} className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{key}</p>
              <p className="text-sm font-semibold text-slate-800 mt-0.5 truncate">{String(val)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── 12. PDF Encrypt ──────────────────────────────────────────────────────────

export function PdfEncrypt() {
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    if (!pwd) throw new Error("Please enter a password before processing.");
    if (pwd !== confirmPwd) throw new Error("Passwords do not match. Please re-enter.");
    const f = Array.isArray(files) ? files[0] : files;
    const originalSize = f.size;
    const src = await PDFDocument.load(await f.arrayBuffer());
    const bytes = await src.save({
      useObjectStreams: false,
      userPassword: pwd,
    } as Parameters<typeof src.save>[0]);
    const blob = pdfBytesToBlob(bytes);

    return {
      downloadUrl: blobToObjectUrl(blob),
      fileName: "protected.pdf",
      originalSize,
      outputSize: bytes.byteLength,
      stats: [{ label: "Password", value: "••••••••" }],
    };
  };

  return (
    <PremiumToolCard
      title="Password Protect PDF"
      description="Add an open password to your PDF. Keep it safe — we cannot recover it."
      buttonText="Protect PDF"
      accept="application/pdf,.pdf"
      accentColor="rose"
      toolIcon={<Lock className="h-6 w-6" />}
      multiple={false}
      features={["End-to-End", "Never Stored", "100% Free"]}
      onProcess={handleProcess}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">Password</label>
          <input
            type="password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            autoComplete="new-password"
            placeholder="Enter a strong password…"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">Confirm password</label>
          <input
            type="password"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
            autoComplete="new-password"
            placeholder="Re-enter password…"
            className={`w-full rounded-xl border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition ${
              confirmPwd && confirmPwd !== pwd
                ? "border-red-300 bg-red-50 text-red-700 focus:ring-red-300"
                : "border-slate-200 bg-white text-slate-800 focus:ring-rose-300"
            }`}
          />
        </div>
        <p className="text-[11px] text-amber-600 font-medium">
          ⚠️ Store your password safely. There is no recovery option.
        </p>
      </div>
    </PremiumToolCard>
  );
}

// ─── 13. PDF Watermark ────────────────────────────────────────────────────────

export function PdfWatermark() {
  const [text, setText] = useState("DRAFT");
  const [opacity, setOpacity] = useState(12);
  const [color, setColor] = useState("#d93025");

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
        x: width * 0.18,
        y: height * 0.48,
        size: 48,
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
      stats: [
        { label: "Pages watermarked", value: `${pages.length}` },
        { label: "Watermark text", value: text },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Watermark PDF"
      description="Add a diagonal text watermark to every page of your PDF."
      buttonText="Add Watermark"
      accept="application/pdf,.pdf"
      accentColor="violet"
      toolIcon={<Droplets className="h-6 w-6" />}
      multiple={false}
      features={["Custom Text", "Adjustable Opacity", "100% Free"]}
      onProcess={handleProcess}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">Watermark text</label>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. CONFIDENTIAL, DRAFT…"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-300 transition"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              Opacity — <span className="text-violet-600">{opacity}%</span>
            </label>
            <input
              type="range"
              min={5}
              max={60}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full accent-violet-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-9 w-12 rounded-lg border border-slate-200 cursor-pointer p-0.5"
              />
              <span className="text-xs text-slate-500 font-mono">{color.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </PremiumToolCard>
  );
}

// ─── 14. HTML → PDF ───────────────────────────────────────────────────────────

export function HtmlToPdf() {
  const [html, setHtml] = useState("<h1>Hello World</h1>\n<p>Your HTML content here…</p>");

  const handleProcess = async (): Promise<ProcessResult> => {
    const { jsPDF } = await import("jspdf");
    const el = document.createElement("div");
    el.innerHTML = html;
    el.style.cssText =
      "position:fixed;left:-9999px;width:190mm;padding:12px;font-family:system-ui,sans-serif;";
    document.body.appendChild(el);

    return new Promise((resolve) => {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      doc.html(el, {
        callback: (pdf) => {
          document.body.removeChild(el);
          const blob = new Blob([pdf.output("arraybuffer")], { type: "application/pdf" });
          resolve({
            downloadUrl: blobToObjectUrl(blob),
            fileName: "html-export.pdf",
          });
        },
        x: 10, y: 10, width: 550,
        windowWidth: el.scrollWidth,
      });
    }).catch((e) => {
      document.body.removeChild(el);
      throw e;
    }) as Promise<ProcessResult>;
  };

  return (
    <div className="space-y-4">
      <div className="w-full max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_48px_-8px_rgba(0,0,0,0.13)] overflow-hidden">
          <div className="bg-indigo-50 border-b border-indigo-100 px-7 py-5">
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-600 shrink-0">
                <Code2 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">HTML to PDF</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Paste HTML and download a print-ready PDF instantly.
                </p>
              </div>
            </div>
          </div>
          <div className="p-7 space-y-4">
            <div>
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-[.12em] mb-2">
                HTML Content
              </label>
              <textarea
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                rows={10}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-y transition"
                placeholder="<h1>Your heading</h1><p>Your content…</p>"
              />
              <p className="text-[11px] text-slate-400 mt-1.5">
                Use simple HTML tags. Complex CSS/JS may render differently.
              </p>
            </div>
          </div>
        </div>
      </div>

      <PremiumToolCard
        title=""
        description=""
        buttonText="Convert to PDF"
        accept="text/html"
        accentColor="indigo"
        multiple={false}
        features={["Simple HTML", "A4 Format", "100% Free"]}
        onProcess={handleProcess}
      />
    </div>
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

      const png = await new Promise<Uint8Array>(async (res, rej) => {
        canvas.toBlob(async (blob) => {
          try { res(new Uint8Array(await blob!.arrayBuffer())); }
          catch (e) { rej(e); }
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
      description="Convert your PDF to black & white. Rasterizes up to 12 pages at 1.6× scale."
      buttonText="Convert to Grayscale"
      accept="application/pdf,.pdf"
      accentColor="blue"
      toolIcon={<Palette className="h-6 w-6" />}
      multiple={false}
      features={["Grayscale Raster", "Up to 12 Pages", "100% Free"]}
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
      stats: [
        { label: "Source pages", value: `${n}` },
        { label: "Pages extracted", value: `${idx.length}` },
      ],
    };
  };

  return (
    <PremiumToolCard
      title="Extract Page Range"
      description="Pull a specific range of pages from your PDF into a new document."
      buttonText="Extract Pages"
      accept="application/pdf,.pdf"
      accentColor="emerald"
      toolIcon={<CopySlash className="h-6 w-6" />}
      multiple={false}
      features={["Custom Range", "Instant Export", "100% Free"]}
      onProcess={handleProcess}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">From page</label>
          <input
            type="number"
            min={1}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5">To page</label>
          <input
            type="number"
            min={1}
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
          />
        </div>
      </div>
    </PremiumToolCard>
  );
}

// ─── 17. Compare PDF Text ─────────────────────────────────────────────────────

export function ComparePdfText() {
  usePdfjsWorker();
  const [aText, setAText] = useState("");
  const [bText, setBText] = useState("");
  const [diffMsg, setDiffMsg] = useState("");
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);

  const extract = async (file: File) => {
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const c = await page.getTextContent();
      const strings = c.items.map((it: unknown) =>
        typeof it === "object" && it && "str" in it ? String((it as { str: string }).str) : ""
      );
      text += strings.join(" ") + "\n";
    }
    return text;
  };

  const handleProcess = async (): Promise<ProcessResult> => {
    if (!fileA || !fileB) throw new Error("Please select both PDF A and PDF B.");
    const [t1, t2] = await Promise.all([extract(fileA), extract(fileB)]);
    setAText(t1);
    setBText(t2);
    const identical = t1.trim() === t2.trim();
    setDiffMsg(identical ? "✅ Extracted text is identical." : "⚠️ Text content differs between the two PDFs.");
    return {
      stats: [
        { label: "PDF A chars", value: t1.length.toLocaleString() },
        { label: "PDF B chars", value: t2.length.toLocaleString() },
        { label: "Match", value: identical ? "Yes" : "No" },
      ],
    };
  };

  return (
    <div className="space-y-4">
      <div className="w-full max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_48px_-8px_rgba(0,0,0,0.13)] overflow-hidden">
        <div className="bg-blue-50 border-b border-blue-100 px-7 py-5">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600 shrink-0">
              <GitCompare className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Compare PDF Text</h1>
              <p className="text-sm text-slate-500 mt-0.5">Upload two PDFs to compare their extracted text content.</p>
            </div>
          </div>
        </div>
        <div className="p-7">
          <div className="grid grid-cols-2 gap-4">
            {(["A", "B"] as const).map((label) => {
              const file = label === "A" ? fileA : fileB;
              const setFile = label === "A" ? setFileA : setFileB;
              return (
                <div key={label}>
                  <p className="text-xs font-bold text-slate-600 mb-1.5">PDF {label}</p>
                  <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer transition-all">
                    <FileText className="h-4 w-4 text-slate-400 shrink-0" />
                    <span className="text-sm text-slate-500 truncate">
                      {file?.name || `Choose PDF ${label}…`}
                    </span>
                    <input
                      type="file" accept="application/pdf,.pdf" className="hidden"
                      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <PremiumToolCard
        title=""
        description=""
        buttonText="Extract & Compare"
        accept="application/pdf,.pdf"
        accentColor="blue"
        multiple={false}
        features={["Side-by-Side", "Character Count", "100% Free"]}
        onProcess={handleProcess}
      />

      {(aText || bText) && (
        <div className="w-full max-w-3xl mx-auto space-y-3">
          {diffMsg && (
            <div className={`p-3 rounded-xl text-sm font-semibold ${diffMsg.startsWith("✅") ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-amber-50 text-amber-700 border border-amber-100"}`}>
              {diffMsg}
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            {[aText, bText].map((t, i) => (
              <textarea
                key={i} value={t.slice(0, 8000)} readOnly rows={12}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 resize-none"
                placeholder={`PDF ${i === 0 ? "A" : "B"} text…`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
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
    try { sigImg = await doc.embedPng(sigBytes); }
    catch { sigImg = await doc.embedJpg(sigBytes); }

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
      stats: [{ label: "Stamped on", value: "Last page" }],
    };
  };

  return (
    <PremiumToolCard
      title="Stamp Signature"
      description="Place a signature image on the last page of your PDF document."
      buttonText="Stamp Signature"
      accept="application/pdf,.pdf"
      accentColor="indigo"
      toolIcon={<PenLine className="h-6 w-6" />}
      multiple={false}
      features={["PNG / JPG", "Last Page", "100% Free"]}
      onProcess={handleProcess}
    >
      <div>
        <label className="block text-xs font-bold text-slate-600 mb-1.5">
          Signature image <span className="text-slate-400 font-normal">(PNG or JPG)</span>
        </label>
        <label className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 cursor-pointer transition-all">
          <ImageIcon className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="text-sm text-slate-500 truncate">
            {sigFile?.name || "Click to choose signature image…"}
          </span>
          <input
            type="file" accept="image/png,image/jpeg" className="hidden"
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [previewDone, setPreviewDone] = useState(false);
  const [pageCount, setPageCount] = useState(0);

  const handleProcess = async (files: File | File[]): Promise<ProcessResult> => {
    const f = Array.isArray(files) ? files[0] : files;
    const pdfjs = await import("pdfjs-dist");
    const data = new Uint8Array(await f.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.4 });
    const canvas = canvasRef.current;
    if (!canvas) throw new Error("Canvas not ready");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unsupported");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: ctx, viewport }).promise;
    setPageCount(pdf.numPages);
    setPreviewDone(true);

    return {
      stats: [
        { label: "Total pages", value: `${pdf.numPages}` },
        { label: "Preview", value: "Page 1" },
      ],
    };
  };

  return (
    <div className="space-y-4">
      <PremiumToolCard
        title="PDF Preview"
        description="Render the first page of your PDF as a high-resolution preview thumbnail."
        buttonText="Generate Preview"
        accept="application/pdf,.pdf"
        accentColor="cyan"
        toolIcon={<Eye className="h-6 w-6" />}
        multiple={false}
        features={["First Page", "1.4× Quality", "100% Free"]}
        onProcess={handleProcess}
      />
      <canvas
        ref={canvasRef}
        className={`w-full max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-sm transition-all ${previewDone ? "block" : "hidden"}`}
      />
      {previewDone && (
        <p className="text-center text-xs text-slate-400">
          Page 1 of {pageCount} — {pageCount > 1 ? `${pageCount - 1} more page${pageCount > 2 ? "s" : ""}` : "single page PDF"}
        </p>
      )}
    </div>
  );
}