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
  { pct: 24, label: "Reading files locally…" },
  { pct: 58, label: "Processing in browser…" },
  { pct: 86, label: "Finalizing output…" },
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

function FileTypeBadge({ file }: { file: File }) {
  if (file.type.startsWith("image/")) {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-700">
        <FileImage className="h-5 w-5" />
      </span>
    );
  }
  if (file.type === "application/pdf") {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-700">
        <FileText className="h-5 w-5" />
      </span>
    );
  }
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-stone-600">
      <FileIcon className="h-5 w-5" />
    </span>
  );
}

async function genPreview(file: File): Promise<string | null> {
  if (!file.type.startsWith("image/")) return null;
  return new Promise((res) => {
    const r = new FileReader();
    r.onload = (e) => res((e.target?.result as string) ?? null);
    r.onerror = () => res(null);
    r.readAsDataURL(file);
  });
}

function formatAcceptHint(accept?: string): string {
  if (!accept) return "Any supported file";
  if (accept.includes("pdf")) return "PDF documents (.pdf)";
  if (accept.includes("png") && !accept.includes("*")) return "PNG images (.png)";
  if (accept.includes("jpeg") || accept.includes("jpg")) return "JPG / JPEG images";
  if (accept.includes("webp")) return "WebP images (.webp)";
  if (accept.includes("image/")) return "JPG, PNG, WebP, GIF images";
  return accept;
}

export default function PremiumToolCard({
  title,
  description,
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
    setProgress(12);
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
    }, 550);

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

  return (
    <div className="tsp-root w-full">
      <div className="rounded-2xl border border-stone-200/90 bg-white shadow-card">
        {/* Clean Studio Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <h2 className="font-display text-[15px] font-bold tracking-tight text-stone-950">
              {title}
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">{description}</p>
          </div>
          <div className="flex items-center gap-2">
            {pasteHint ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                <ClipboardPaste className="h-3.5 w-3.5" />
                Pasted from clipboard
              </span>
            ) : (
              <span className="hidden items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-stone-500 sm:inline-flex">
                <ClipboardPaste className="h-3 w-3" />
                Paste file with Ctrl+V
              </span>
            )}
            {entries.length > 0 && !isProcessing ? (
              <button
                type="button"
                onClick={reset}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-600 transition hover:bg-stone-50 hover:text-stone-950"
              >
                Reset
              </button>
            ) : null}
          </div>
        </div>

        {/* Workspace Body */}
        <div className="p-5 sm:p-7">
          {result !== null ? (
            /* ── COMPLETION STATE ── */
            <div className="space-y-6 py-2">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600 shadow-subtle">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-stone-950">
                  Ready to download
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Processed locally in your browser{result.fileName ? ` · ${result.fileName}` : ""}.
                </p>
              </div>

              {(result.originalSize !== undefined ||
                result.outputSize !== undefined ||
                result.stats?.length) && (
                <div className="grid gap-3 sm:grid-cols-3">
                  {result.originalSize !== undefined && (
                    <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-3.5 text-center">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                        Original
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
                        {fmtBytes(result.originalSize)}
                      </p>
                    </div>
                  )}
                  {result.outputSize !== undefined && (
                    <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-3.5 text-center">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                        Output Size
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
                        {fmtBytes(result.outputSize)}
                      </p>
                    </div>
                  )}
                  {result.originalSize !== undefined && result.outputSize !== undefined && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-center">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                        Size Change
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-emerald-800 tabular-nums">
                        {fmtPct(result.originalSize, result.outputSize)}
                      </p>
                    </div>
                  )}
                  {result.stats?.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-stone-200 bg-stone-50/80 p-3.5 text-center"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                        {s.label}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {result.downloadUrl ? (
                  <a
                    href={result.downloadUrl}
                    download={result.fileName ?? "output"}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white shadow-subtle transition hover:bg-stone-800"
                  >
                    <Download className="h-4 w-4" />
                    Download {result.fileName ?? "File"}
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
                >
                  <RefreshCw className="h-4 w-4" />
                  Process another
                </button>
              </div>
            </div>
          ) : (
            /* ── UPLOAD & CONFIGURE STATE ── */
            <div className="space-y-5">
              <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                onChange={handleChange}
                className="hidden"
                aria-label={`Upload ${multiple ? "files" : "file"}`}
              />

              {/* Dropzone */}
              <div
                onClick={() => !isProcessing && inputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && !isProcessing) {
                    e.preventDefault();
                    inputRef.current?.click();
                  }
                }}
                className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 text-center transition ${
                  entries.length ? "py-7" : "py-12 sm:py-14"
                } ${
                  isDragging
                    ? "border-blue-500 bg-blue-50/50"
                    : "border-stone-300 bg-stone-50/70 hover:border-stone-400 hover:bg-stone-50"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-subtle transition ${
                    isDragging
                      ? "border-blue-300 bg-blue-100 text-blue-700"
                      : "border-stone-200 bg-white text-stone-700 group-hover:scale-105 group-hover:border-stone-300"
                  }`}
                >
                  <UploadCloud className="h-6 w-6" />
                </div>

                <p className="mt-4 font-display text-base font-bold text-stone-900">
                  {isDragging
                    ? "Drop to add files"
                    : entries.length && multiple
                    ? "Drop more files or click to add"
                    : `Drop your ${multiple ? "files" : "file"} here, or click to browse`}
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Supports {formatAcceptHint(accept)}
                  {multiple ? " · Multiple files supported" : ""}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition group-hover:bg-stone-800">
                  {entries.length && multiple ? (
                    <>
                      <Plus className="h-3.5 w-3.5" /> Add more files
                    </>
                  ) : (
                    `Choose ${multiple ? "files" : "file"}`
                  )}
                </span>
              </div>

              {/* Selected File Queue */}
              {entries.length > 0 ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-semibold text-stone-700">
                      {entries.length} {entries.length === 1 ? "file" : "files"} selected ({fmtBytes(totalSize)})
                    </span>
                    {multiple && entries.length > 1 ? (
                      <span>Drag handle to reorder</span>
                    ) : null}
                  </div>
                  <ul className="space-y-2">
                    {entries.map((e, i) => (
                      <li
                        key={e.id}
                        draggable={multiple}
                        onDragStart={() => onRDragStart(i)}
                        onDragEnter={() => onRDragEnter(i)}
                        onDragEnd={onRDragEnd}
                        onDragOver={(ev) => ev.preventDefault()}
                        className={`flex items-center gap-3 rounded-xl border bg-white p-3 transition ${
                          dragOver === i
                            ? "border-blue-400 bg-blue-50/40"
                            : "border-stone-200 hover:border-stone-300"
                        }`}
                      >
                        {multiple ? (
                          <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-stone-400" />
                        ) : null}
                        {e.preview ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={e.preview}
                            alt={e.file.name}
                            className="h-10 w-10 shrink-0 rounded-lg border border-stone-200 object-cover"
                          />
                        ) : (
                          <FileTypeBadge file={e.file} />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-stone-900">
                            {e.file.name}
                          </p>
                          <p className="text-xs text-stone-500 tabular-nums">
                            {fmtBytes(e.file.size)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setEntries((prev) => prev.filter((item) => item.id !== e.id))
                          }
                          aria-label={`Remove ${e.file.name}`}
                          className="rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Tool-Specific Options Panel */}
              {children ? (
                <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 sm:p-5">
                  {children}
                </div>
              ) : null}

              {/* Error Banner */}
              {error ? (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{error}</span>
                </div>
              ) : null}

              {/* Progress Bar */}
              {isProcessing ? (
                <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                      {progLabel}
                    </span>
                    <span className="tabular-nums">{progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ) : null}

              {/* Action CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={!entries.length || isProcessing}
                  onClick={() => void handleProcess()}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-subtle transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing…
                    </>
                  ) : (
                    <>
                      {buttonText}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}