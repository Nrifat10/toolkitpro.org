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
} from "lucide-react";

export interface ProcessResult {
  downloadUrl?: string;
  fileName?: string;
  originalSize?: number;
  outputSize?: number;
  stats?: { label: string; value: string }[];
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

const PROGRESS_STEPS = [
  { pct: 26, label: "Reading files locally…" },
  { pct: 62, label: "Processing in browser…" },
  { pct: 88, label: "Preparing download…" },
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
  if (accept?.includes("image") || accept?.includes("png") || accept?.includes("jpg") || accept?.includes("webp")) {
    return multiple ? "Select images" : "Select image";
  }
  return multiple ? "Select files" : "Select file";
}

function getDropHint(accept?: string): string {
  if (accept?.includes("pdf")) return "or drop PDFs here";
  if (accept?.includes("image") || accept?.includes("png") || accept?.includes("jpg") || accept?.includes("webp")) {
    return "or drop images here";
  }
  return "or drop files here";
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
  const [progress, setProgress] = useState(0);
  const [progLabel, setProgLabel] = useState("Preparing…");
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pasteHint, setPasteHint] = useState(false);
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
    setIsProcessing(true);
    setProgress(15);
    setProgLabel("Reading files locally…");
    setError(null);
    setResult(null);

    let step = 0;
    const tick = setInterval(() => {
      if (step < PROGRESS_STEPS.length) {
        setProgress(PROGRESS_STEPS[step].pct);
        setProgLabel(PROGRESS_STEPS[step].label);
        step++;
      }
    }, 520);

    try {
      const res = await onProcess(multiple ? entries.map((e) => e.file) : entries[0].file);
      clearInterval(tick);
      setProgress(100);
      setProgLabel("Complete");
      setResult(res ?? {});
    } catch (err: unknown) {
      clearInterval(tick);
      setProgress(0);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setEntries([]);
    setResult(null);
    setError(null);
    setProgress(0);
    setProgLabel("Preparing…");
  };

  const totalSize = entries.reduce((s, e) => s + e.file.size, 0);
  const selectLabel = getSelectLabel(accept, multiple);
  const dropHint = getDropHint(accept);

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

      {/* ── STAGE 3: DOWNLOAD READY (iLovePDF style) ── */}
      {result !== null ? (
        <div className="rounded-2xl border border-stone-200 bg-white px-6 py-12 text-center shadow-card sm:px-10 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-stone-950">
            Your file is ready!
          </h2>
          <p className="mt-1.5 text-sm text-stone-500">
            {result.fileName ? `${result.fileName} · ` : ""}Processed locally in your browser.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {result.downloadUrl ? (
              <a
                href={result.downloadUrl}
                download={result.fileName ?? "output"}
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-[#E5322D] px-9 py-3.5 text-base font-bold text-white shadow-lg shadow-red-600/25 transition hover:bg-[#c8231f] active:scale-[0.99]"
              >
                <Download className="h-5 w-5" />
                Download {result.fileName ?? "File"}
              </a>
            ) : null}
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-white px-6 py-3.5 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
            >
              <RefreshCw className="h-4 w-4" />
              Process more
            </button>
          </div>

          {(result.originalSize !== undefined ||
            result.outputSize !== undefined ||
            result.stats?.length) && (
            <div className="mx-auto mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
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
                  <p className="text-[11px] font-semibold uppercase text-emerald-700">Saved</p>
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
          className={`flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition sm:min-h-[340px] ${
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
            className="inline-flex min-h-[60px] items-center justify-center gap-3 rounded-2xl bg-[#E5322D] px-10 py-4 font-display text-lg font-bold text-white shadow-lg shadow-red-600/25 transition hover:scale-[1.015] hover:bg-[#c8231f] active:scale-[0.99] sm:px-12 sm:text-xl"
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
              Paste from clipboard (Ctrl+V)
            </span>
          </div>

          {/* If a tool provides custom options/inputs usable before file drop (e.g. HTML to PDF or custom dual inputs) */}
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
        /* ── STAGE 2: ICONIC iLovePDF SPLIT WORKBENCH (File Cards + Right Action Panel) ── */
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
                    className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-50 hover:text-stone-950"
                  >
                    Clear all
                  </button>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {entries.map((e, i) => (
                  <div
                    key={e.id}
                    draggable={multiple}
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
                      onClick={() => setEntries((prev) => prev.filter((item) => item.id !== e.id))}
                      aria-label={`Remove ${e.file.name}`}
                      className="absolute right-2 top-2 rounded-full p-1 text-stone-400 transition hover:bg-red-50 hover:text-[#E5322D]"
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
                    onClick={() => inputRef.current?.click()}
                    className="flex min-h-[168px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-white/70 p-4 text-stone-600 transition hover:border-[#E5322D] hover:bg-white hover:text-[#E5322D]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5322D] text-white shadow-sm">
                      <Plus className="h-5 w-5" />
                    </span>
                    <span className="mt-2.5 text-xs font-bold">Add more files</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="flex min-h-[168px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-white/70 p-4 text-stone-600 transition hover:border-stone-400 hover:bg-white hover:text-stone-900"
                  >
                    <RefreshCw className="h-5 w-5" />
                    <span className="mt-2 text-xs font-semibold">Replace file</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Sidebar: Options + Big Action CTA */}
            <div className="flex flex-col justify-between border-t border-stone-200 bg-white p-5 sm:p-6 lg:col-span-4 lg:border-l lg:border-t-0">
              <div className="space-y-4">
                <div className="border-b border-stone-100 pb-3">
                  <h2 className="font-display text-lg font-extrabold text-stone-950">{title}</h2>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Adjust options below and click to run locally.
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
                  <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-3.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#E5322D]" />
                        {progLabel}
                      </span>
                      <span className="tabular-nums">{progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                      <div
                        className="h-full rounded-full bg-[#E5322D] transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100">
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