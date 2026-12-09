"use client";

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  DragEvent,
  ChangeEvent,
} from "react";
import {
  UploadCloud,
  FileText,
  FileImage,
  File as FileIcon,
  X,
  Loader2,
  CheckCircle2,
  Download,
  RefreshCw,
  GripVertical,
  ClipboardPaste,
  ArrowRight,
  Plus,
  AlertCircle,
  ShieldCheck,
  Check,
  Copy,
  Clock,
} from "lucide-react";

export interface DownloadItem {
  url: string;
  fileName: string;
  size?: number;
  label?: string;
}

export interface ProcessResult {
  downloadUrl?: string;
  fileName?: string;
  originalSize?: number;
  outputSize?: number;
  stats?: { label: string; value: string }[];
  /** Optional list of multiple downloadable files (e.g. split pages or exported images) */
  downloads?: DownloadItem[];
  /** Optional image preview URL shown on completion */
  previewUrl?: string;
  /** Optional copyable text output shown on completion */
  previewText?: string;
}

type AccentKey =
  | "red"
  | "blue"
  | "emerald"
  | "violet"
  | "orange"
  | "rose"
  | "amber"
  | "cyan"
  | "indigo";

export interface PremiumToolCardProps {
  title: string;
  description: string;
  buttonText?: string;
  accept?: string;
  accentColor?: AccentKey;
  toolIcon?: React.ReactNode;
  multiple?: boolean;
  onProcess: (files: File | File[]) => Promise<ProcessResult | void>;
  children?: React.ReactNode;
  features?: [string, string, string];
}

interface FileEntry {
  file: File;
  id: string;
  preview: string | null;
}

const PROCESS_STAGES = [
  { pct: 22, label: "Reading files locally" },
  { pct: 58, label: "Processing in browser engine" },
  { pct: 88, label: "Packaging output" },
];

const fmtBytes = (b: number) =>
  b === 0
    ? "0 B"
    : b < 1024
    ? `${b} B`
    : b < 1048576
    ? `${(b / 1024).toFixed(1)} KB`
    : `${(b / 1048576).toFixed(2)} MB`;

const fmtPct = (before: number, after: number) => {
  if (!before) return "0%";
  const s = ((before - after) / before) * 100;
  return s > 0 ? `-${s.toFixed(1)}%` : `+${Math.abs(s).toFixed(1)}%`;
};

async function genPreview(file: File): Promise<string | null> {
  if (!file.type.startsWith("image/")) return null;
  return new Promise((res) => {
    const r = new FileReader();
    r.onload = (e) => res((e.target?.result as string) ?? null);
    r.onerror = () => res(null);
    r.readAsDataURL(file);
  });
}

function getSelectLabel(accept?: string, multiple?: boolean): string {
  if (accept?.includes("pdf")) return multiple ? "Select PDF files" : "Select PDF file";
  if (
    accept?.includes("image") ||
    accept?.includes("png") ||
    accept?.includes("jpg") ||
    accept?.includes("webp")
  ) {
    return multiple ? "Select images" : "Select image";
  }
  return multiple ? "Select files" : "Select file";
}

function getDropHint(accept?: string): string {
  if (accept?.includes("pdf")) return "or drop PDF files anywhere here";
  if (
    accept?.includes("image") ||
    accept?.includes("png") ||
    accept?.includes("jpg") ||
    accept?.includes("webp")
  ) {
    return "or drop image files anywhere here";
  }
  return "or drop files anywhere here";
}

export default function PremiumToolCard({
  title,
  buttonText = "Process",
  accept,
  multiple = false,
  onProcess,
  children,
}: PremiumToolCardProps) {
  const [entries, setEntries] = useState<FileEntry[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pasteHint, setPasteHint] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [dragSrc, setDragSrc] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback(
    async (incoming: File[]) => {
      const toAdd = multiple ? incoming : incoming.slice(0, 1);
      const next: FileEntry[] = await Promise.all(
        toAdd.map(async (f) => ({
          file: f,
          id: `${f.name}-${f.size}-${Math.random()}`,
          preview: await genPreview(f),
        })),
      );
      setEntries((prev) => {
        const merged = multiple ? [...prev, ...next] : next;
        const seen = new Set<string>();
        return merged.filter((e) => {
          const k = `${e.file.name}-${e.file.size}`;
          return seen.has(k) ? false : (seen.add(k), true);
        });
      });
      setResult(null);
      setError(null);
      setProgress(0);
      setStageIdx(0);
      setElapsedMs(null);
    },
    [multiple],
  );

  useEffect(() => {
    const onPaste = async (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.items ?? [])
        .filter((i) => i.kind === "file")
        .map((i) => i.getAsFile())
        .filter(Boolean) as File[];
      if (!files.length) return;
      await addFiles(files);
      setPasteHint(true);
      setTimeout(() => setPasteHint(false), 2200);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [addFiles]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) void addFiles(Array.from(e.target.files));
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) void addFiles(Array.from(e.dataTransfer.files));
  };

  const onRDragStart = (i: number) => setDragSrc(i);
  const onRDragEnter = (i: number) => setDragOver(i);
  const onRDragEnd = () => {
    if (dragSrc !== null && dragOver !== null && dragSrc !== dragOver) {
      setEntries((prev) => {
        const a = [...prev];
        const [m] = a.splice(dragSrc, 1);
        a.splice(dragOver, 0, m);
        return a;
      });
    }
    setDragSrc(null);
    setDragOver(null);
  };

  const handleProcess = async () => {
    if (!entries.length) return;
    const t0 = performance.now();
    setIsProcessing(true);
    setStageIdx(0);
    setProgress(16);
    setError(null);
    setResult(null);
    setElapsedMs(null);

    let step = 0;
    const tick = setInterval(() => {
      if (step < PROCESS_STAGES.length) {
        setStageIdx(step);
        setProgress(PROCESS_STAGES[step].pct);
        step++;
      }
    }, 420);

    try {
      const res = await onProcess(multiple ? entries.map((e) => e.file) : entries[0].file);
      clearInterval(tick);
      setStageIdx(PROCESS_STAGES.length);
      setProgress(100);
      setElapsedMs(Math.max(10, Math.round(performance.now() - t0)));
      setResult(res ?? {});
    } catch (err: unknown) {
      clearInterval(tick);
      setProgress(0);
      setStageIdx(0);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAllSequentially = (items: DownloadItem[]) => {
    items.forEach((item, idx) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = item.url;
        a.download = item.fileName;
        a.click();
      }, idx * 180);
    });
  };

  const reset = () => {
    setEntries([]);
    setResult(null);
    setError(null);
    setProgress(0);
    setStageIdx(0);
    setElapsedMs(null);
  };

  const totalSize = entries.reduce((s, e) => s + e.file.size, 0);
  const selectLabel = getSelectLabel(accept, multiple);
  const dropHint = getDropHint(accept);
  const currentStep = result !== null ? 3 : entries.length > 0 ? 2 : 1;

  return (
    <div
      className="tsp-root w-full"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDragging(false);
      }}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
        aria-label={selectLabel}
      />

      {/* Compact 3-Step Workflow Indicator */}
      <div className="mb-3 flex items-center justify-center gap-2 text-[11px] font-semibold text-stone-400">
        {[
          { step: 1, label: "Select" },
          { step: 2, label: "Configure & Run" },
          { step: 3, label: "Download" },
        ].map((item, idx) => {
          const done = currentStep > item.step;
          const active = currentStep === item.step;
          return (
            <React.Fragment key={item.step}>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 transition ${
                  active
                    ? "bg-stone-900 text-white"
                    : done
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-stone-100 text-stone-500"
                }`}
              >
                {done ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <span className="font-mono text-[10px]">{item.step}</span>
                )}
                {item.label}
              </span>
              {idx < 2 ? <span className="h-px w-4 bg-stone-200" aria-hidden="true" /> : null}
            </React.Fragment>
          );
        })}
      </div>

      {/* ── STAGE 3: DOWNLOAD READY ── */}
      {result !== null ? (
        <div className="rounded-2xl border border-stone-200 bg-white px-6 py-10 text-center shadow-card sm:px-10 sm:py-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-4 ring-emerald-50">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-stone-950">
            Ready to download
          </h2>
          <p className="mt-1.5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-stone-500">
            <span>{result.fileName ? result.fileName : "Processing complete"}</span>
            {elapsedMs !== null ? (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <Clock className="h-3.5 w-3.5" />
                  Completed in {(elapsedMs / 1000).toFixed(2)}s locally
                </span>
              </>
            ) : null}
          </p>

          {/* Optional Image Output Preview */}
          {result.previewUrl ? (
            <div className="mx-auto mt-6 max-w-md overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result.previewUrl}
                alt={result.fileName ?? "Processed output preview"}
                className="mx-auto max-h-56 rounded-lg object-contain"
              />
            </div>
          ) : null}

          {/* Primary Single Download OR Multi-file Download All */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {result.downloadUrl ? (
              <a
                href={result.downloadUrl}
                download={result.fileName ?? "output"}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#E5322D] px-8 py-3 text-base font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#c8231f] active:scale-[0.99]"
              >
                <Download className="h-5 w-5" />
                Download {result.fileName ?? "File"}
              </a>
            ) : result.downloads && result.downloads.length > 0 ? (
              <button
                type="button"
                onClick={() => downloadAllSequentially(result.downloads!)}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#E5322D] px-8 py-3 text-base font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#c8231f]"
              >
                <Download className="h-5 w-5" />
                Download all ({result.downloads.length} files)
              </button>
            ) : null}

            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
            >
              <RefreshCw className="h-4 w-4" />
              Process another
            </button>
          </div>

          {/* Individual Multi-File Download Cards (fixes Chrome multi-download blocking!) */}
          {result.downloads && result.downloads.length > 0 ? (
            <div className="mx-auto mt-6 max-w-2xl text-left">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                Individual files ({result.downloads.length})
              </p>
              <div className="grid max-h-64 gap-2 overflow-y-auto rounded-xl border border-stone-200 bg-stone-50/70 p-3 sm:grid-cols-2">
                {result.downloads.map((d) => (
                  <a
                    key={d.fileName}
                    href={d.url}
                    download={d.fileName}
                    className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-800 transition hover:border-[#E5322D] hover:text-[#E5322D]"
                  >
                    <span className="truncate">{d.label || d.fileName}</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-stone-400">
                      {d.size ? <span className="font-mono text-[10px]">{fmtBytes(d.size)}</span> : null}
                      <Download className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : null}

          {/* Optional Copyable Text Output */}
          {result.previewText ? (
            <div className="mx-auto mt-6 max-w-2xl text-left">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Output Text</span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(result.previewText!);
                      setCopiedText(true);
                      setTimeout(() => setCopiedText(false), 1800);
                    } catch {
                      /* ignore */
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  {copiedText ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedText ? "Copied" : "Copy text"}
                </button>
              </div>
              <textarea
                readOnly
                value={result.previewText}
                rows={5}
                className="w-full font-mono text-xs"
              />
            </div>
          ) : null}

          {/* Stats Strip */}
          {(result.originalSize !== undefined ||
            result.outputSize !== undefined ||
            result.stats?.length) && (
            <div className="mx-auto mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
              {result.originalSize !== undefined && (
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-stone-500">Original</p>
                  <p className="mt-0.5 font-display text-base font-bold text-stone-900 tabular-nums">
                    {fmtBytes(result.originalSize)}
                  </p>
                </div>
              )}
              {result.outputSize !== undefined && (
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-stone-500">Output</p>
                  <p className="mt-0.5 font-display text-base font-bold text-stone-900 tabular-nums">
                    {fmtBytes(result.outputSize)}
                  </p>
                </div>
              )}
              {result.originalSize !== undefined && result.outputSize !== undefined && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-emerald-700">Size Change</p>
                  <p className="mt-0.5 font-display text-base font-bold text-emerald-800 tabular-nums">
                    {fmtPct(result.originalSize, result.outputSize)}
                  </p>
                </div>
              )}
              {result.stats?.map((s) => (
                <div key={s.label} className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-stone-500">{s.label}</p>
                  <p className="mt-0.5 font-display text-base font-bold text-stone-900 tabular-nums">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : entries.length === 0 ? (
        /* ── STAGE 1: ICONIC iLovePDF CENTERED BIG CTA DROP STAGE ── */
        <div
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`flex min-h-[290px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition sm:min-h-[330px] ${
            isDragging
              ? "border-[#E5322D] bg-red-50/60"
              : "border-stone-300 bg-white shadow-card hover:border-[#E5322D]/60 hover:bg-stone-50/40"
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-2xl bg-[#E5322D] px-10 py-4 font-display text-lg font-bold text-white shadow-lg shadow-red-600/25 transition hover:scale-[1.015] hover:bg-[#c8231f] active:scale-[0.99] sm:px-12 sm:text-xl"
          >
            <UploadCloud className="h-6 w-6" />
            {selectLabel}
          </button>

          <p className="mt-4 text-sm font-medium text-stone-500">
            {isDragging ? "Release to add your files" : dropHint}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              100% private — never uploaded
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClipboardPaste className="h-3.5 w-3.5" />
              Paste with Ctrl+V
            </span>
          </div>

          {children ? (
            <div
              className="mt-7 w-full max-w-xl rounded-xl border border-stone-200 bg-stone-50/90 p-4 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {children}
            </div>
          ) : null}
        </div>
      ) : (
        /* ── STAGE 2: ICONIC iLovePDF SPLIT WORKBENCH ── */
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-card">
          <div className="grid lg:grid-cols-12">
            {/* Left Stage: Visual File Cards Grid */}
            <div
              className={`min-h-[340px] p-5 sm:p-6 lg:col-span-8 ${
                isDragging ? "bg-red-50/50" : "bg-stone-100/75"
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                  {entries.length} {entries.length === 1 ? "file" : "files"} · {fmtBytes(totalSize)}
                  {multiple && entries.length > 1 ? " · Drag to reorder" : ""}
                </span>
                <div className="flex items-center gap-2">
                  {pasteHint ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                      Pasted!
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={reset}
                    disabled={isProcessing}
                    className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-50 hover:text-stone-950 disabled:opacity-50"
                  >
                    Clear all
                  </button>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {entries.map((e, i) => (
                  <div
                    key={e.id}
                    draggable={multiple && !isProcessing}
                    onDragStart={() => onRDragStart(i)}
                    onDragEnter={() => onRDragEnter(i)}
                    onDragEnd={onRDragEnd}
                    onDragOver={(ev) => ev.preventDefault()}
                    className={`group relative flex flex-col items-center rounded-xl border bg-white p-4 text-center shadow-subtle transition ${
                      dragOver === i
                        ? "border-[#E5322D] ring-2 ring-red-500/20"
                        : "border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    {multiple ? (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-0.5 rounded-md bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-stone-600">
                        <GripVertical className="h-3 w-3 cursor-grab text-stone-400" />
                        {i + 1}
                      </span>
                    ) : null}

                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => setEntries((prev) => prev.filter((item) => item.id !== e.id))}
                      aria-label={`Remove ${e.file.name}`}
                      className="absolute right-2 top-2 rounded-full p-1 text-stone-400 transition hover:bg-red-50 hover:text-[#E5322D] disabled:opacity-40"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <div className="mt-4 flex h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-stone-50">
                      {e.preview ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={e.preview}
                          alt={e.file.name}
                          className="h-full w-full object-contain"
                        />
                      ) : e.file.type === "application/pdf" ? (
                        <FileText className="h-12 w-12 text-[#E5322D]" strokeWidth={1.5} />
                      ) : e.file.type.startsWith("image/") ? (
                        <FileImage className="h-12 w-12 text-amber-500" strokeWidth={1.5} />
                      ) : (
                        <FileIcon className="h-12 w-12 text-stone-400" strokeWidth={1.5} />
                      )}
                    </div>

                    <p className="mt-3 w-full truncate text-xs font-semibold text-stone-900" title={e.file.name}>
                      {e.file.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-500 tabular-nums">
                      {fmtBytes(e.file.size)}
                    </p>
                  </div>
                ))}

                {multiple ? (
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => inputRef.current?.click()}
                    className="flex min-h-[168px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-white/70 p-4 text-stone-600 transition hover:border-[#E5322D] hover:bg-white hover:text-[#E5322D] disabled:opacity-40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5322D] text-white shadow-sm">
                      <Plus className="h-5 w-5" />
                    </span>
                    <span className="mt-2.5 text-xs font-bold">Add more files</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => inputRef.current?.click()}
                    className="flex min-h-[168px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-white/70 p-4 text-stone-600 transition hover:border-stone-400 hover:bg-white hover:text-stone-900 disabled:opacity-40"
                  >
                    <RefreshCw className="h-5 w-5" />
                    <span className="mt-2 text-xs font-semibold">Replace file</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Sidebar: Options + Live Processing Stepper + CTA */}
            <div className="flex flex-col justify-between border-t border-stone-200 bg-white p-5 sm:p-6 lg:col-span-4 lg:border-l lg:border-t-0">
              <div className="space-y-4">
                <div className="border-b border-stone-100 pb-3">
                  <h2 className="font-display text-lg font-extrabold text-stone-950">{title}</h2>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Runs locally in your browser—zero upload delay.
                  </p>
                </div>

                {children ? <div className="space-y-3">{children}</div> : null}

                {error ? (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{error}</span>
                  </div>
                ) : null}

                {isProcessing ? (
                  <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50 p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-stone-800">
                      <span className="inline-flex items-center gap-1.5">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#E5322D]" />
                        Processing…
                      </span>
                      <span className="font-mono tabular-nums">{progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                      <div
                        className="h-full rounded-full bg-[#E5322D] transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <ul className="space-y-1.5 pt-1 text-[11px]">
                      {PROCESS_STAGES.map((st, idx) => (
                        <li
                          key={st.label}
                          className={`flex items-center gap-2 ${
                            idx < stageIdx
                              ? "font-medium text-emerald-700"
                              : idx === stageIdx
                              ? "font-semibold text-stone-900"
                              : "text-stone-400"
                          }`}
                        >
                          {idx < stageIdx ? (
                            <Check className="h-3 w-3 text-emerald-600" />
                          ) : idx === stageIdx ? (
                            <Loader2 className="h-3 w-3 animate-spin text-[#E5322D]" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-stone-300 ml-0.5 mr-1" />
                          )}
                          {st.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 border-t border-stone-100 pt-4">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => void handleProcess()}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#E5322D] px-6 py-3.5 font-display text-base font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#c8231f] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Processing…
                    </>
                  ) : (
                    <>
                      {buttonText}
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}