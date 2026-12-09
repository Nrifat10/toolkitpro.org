"use client";

import imageCompression from "browser-image-compression";
import { useEffect, useRef, useState } from "react";
import { Download, Pipette } from "lucide-react";
import { CopyButton, Field, PrimaryButton, ToolSurface } from "../ui-shell";
import PremiumToolCard from "@/components/PremiumToolCard";
import * as QRCode from "qrcode";

function downloadUrl(url: string, name: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
}

async function bitmapToBlob(
  bmp: ImageBitmap,
  type: "image/jpeg" | "image/png",
  fillWhite = false,
): Promise<Blob> {
  const c = document.createElement("canvas");
  c.width = bmp.width;
  c.height = bmp.height;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  if (fillWhite) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
  }
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  return new Promise<Blob>((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), type, 0.92),
  );
}

export function ImageCompressor() {
  const [q, setQ] = useState(0.75);

  return (
    <PremiumToolCard
      title="Compress Image"
      description="Shrink JPG, PNG, or WebP file weight while keeping visuals crisp."
      buttonText="Compress Image"
      accept="image/*"
      accentColor="blue"
      onProcess={async (file) => {
        const f = file as File;
        const out = await imageCompression(f, {
          maxWidthOrHeight: 2400,
          initialQuality: q,
          useWebWorker: true,
        });
        const url = URL.createObjectURL(out);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: "toolkitpro-compressed.jpg",
          originalSize: f.size,
          outputSize: out.size,
        };
      }}
    >
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-semibold text-stone-700">
          <span>Output quality</span>
          <span className="font-mono">{Math.round(q * 100)}%</span>
        </div>
        <input
          type="range"
          min={0.35}
          max={0.95}
          step={0.05}
          value={q}
          onChange={(e) => setQ(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </PremiumToolCard>
  );
}

export function ImageResizer() {
  const [w, setW] = useState("1200");

  return (
    <PremiumToolCard
      title="Resize Image"
      description="Scale to a target pixel width while preserving the original aspect ratio."
      buttonText="Resize Image"
      accept="image/*"
      accentColor="emerald"
      onProcess={async (file) => {
        const f = file as File;
        const width = Math.max(16, parseInt(w, 10) || 1200);
        const bmp = await createImageBitmap(f);
        const ratio = width / bmp.width;
        const height = Math.max(1, Math.round(bmp.height * ratio));
        const c = document.createElement("canvas");
        c.width = width;
        c.height = height;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        ctx.drawImage(bmp, 0, 0, width, height);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/jpeg", 0.92),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: `resized-${width}x${height}.jpg`,
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Dimensions", value: `${width} × ${height} px` }],
        };
      }}
    >
      <div className="space-y-2">
        <Field label="Target Width (px)">
          <input type="number" min={16} max={8000} value={w} onChange={(e) => setW(e.target.value)} className="w-full font-mono" />
        </Field>
        <div className="flex flex-wrap gap-1.5">
          {["400", "800", "1200", "1920"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setW(preset)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                w === preset ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-700"
              }`}
            >
              {preset}px
            </button>
          ))}
        </div>
      </div>
    </PremiumToolCard>
  );
}

export function ImageCropper() {
  const [l, setL] = useState(0);
  const [t, setT] = useState(0);
  const [cw, setCw] = useState(400);
  const [ch, setCh] = useState(400);

  return (
    <PremiumToolCard
      title="Crop Image"
      description="Crop an image to exact pixel coordinates and export as lossless PNG."
      buttonText="Crop & Download PNG"
      accept="image/*"
      accentColor="violet"
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const safeW = Math.max(1, Math.min(cw, bmp.width - Math.max(0, l)));
        const safeH = Math.max(1, Math.min(ch, bmp.height - Math.max(0, t)));
        const c = document.createElement("canvas");
        c.width = safeW;
        c.height = safeH;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        ctx.drawImage(bmp, Math.max(0, l), Math.max(0, t), safeW, safeH, 0, 0, safeW, safeH);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: "toolkitpro-crop.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Crop size", value: `${safeW} × ${safeH} px` }],
        };
      }}
    >
      <div className="grid grid-cols-2 gap-3">
        {(
          [
            ["Left (px)", l, setL],
            ["Top (px)", t, setT],
            ["Width (px)", cw, setCw],
            ["Height (px)", ch, setCh],
          ] as [string, number, (n: number) => void][]
        ).map(([label, val, set]) => (
          <Field key={label} label={label}>
            <input type="number" min={0} value={val} onChange={(e) => set(+e.target.value)} className="w-full font-mono" />
          </Field>
        ))}
      </div>
    </PremiumToolCard>
  );
}

export const PngToJpg = () => (
  <PremiumToolCard
    title="PNG → JPG"
    description="Convert PNG images to lightweight JPG format (transparency becomes white)."
    buttonText="Convert to JPG"
    accept="image/png,.png"
    accentColor="blue"
    onProcess={async (file) => {
      const f = file as File;
      const bmp = await createImageBitmap(f);
      const blob = await bitmapToBlob(bmp, "image/jpeg", true);
      const url = URL.createObjectURL(blob);
      return {
        downloadUrl: url,
        previewUrl: url,
        fileName: "converted.jpg",
        originalSize: f.size,
        outputSize: blob.size,
      };
    }}
  />
);

export const JpgToPng = () => (
  <PremiumToolCard
    title="JPG → PNG"
    description="Convert JPG photos into lossless PNG format."
    buttonText="Convert to PNG"
    accept="image/jpeg,.jpg,.jpeg"
    accentColor="emerald"
    onProcess={async (file) => {
      const f = file as File;
      const bmp = await createImageBitmap(f);
      const blob = await bitmapToBlob(bmp, "image/png");
      const url = URL.createObjectURL(blob);
      return {
        downloadUrl: url,
        previewUrl: url,
        fileName: "converted.png",
        originalSize: f.size,
        outputSize: blob.size,
      };
    }}
  />
);

export const WebpConverter = () => (
  <PremiumToolCard
    title="WebP → PNG"
    description="Convert WebP images into universally compatible PNG files."
    buttonText="Convert to PNG"
    accept="image/webp,.webp"
    accentColor="violet"
    onProcess={async (file) => {
      const f = file as File;
      const bmp = await createImageBitmap(f);
      const blob = await bitmapToBlob(bmp, "image/png");
      const url = URL.createObjectURL(blob);
      return {
        downloadUrl: url,
        previewUrl: url,
        fileName: "converted.png",
        originalSize: f.size,
        outputSize: blob.size,
      };
    }}
  />
);

export function ImageToBase64() {
  return (
    <PremiumToolCard
      title="Image to Base64"
      description="Encode any image into a copy-ready Base64 data URL string for HTML or CSS."
      buttonText="Encode to Base64"
      accept="image/*"
      accentColor="amber"
      onProcess={async (file) => {
        const f = file as File;
        const b64 = await new Promise<string>((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(String(r.result));
          r.onerror = rej;
          r.readAsDataURL(f);
        });
        const blob = new Blob([b64], { type: "text/plain" });
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "image-base64.txt",
          previewUrl: b64,
          previewText: b64,
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Characters", value: b64.length.toLocaleString() }],
        };
      }}
    />
  );
}

export function Base64ToImage() {
  const [raw, setRaw] = useState("");
  const [dims, setDims] = useState<string>("");

  const trimmed = raw.trim();
  const src = trimmed
    ? trimmed.startsWith("data:image/")
      ? trimmed
      : `data:image/png;base64,${trimmed}`
    : null;

  return (
    <ToolSurface title="Base64 to Image Decoder">
      <Field label="Paste Base64 String or Data URL">
        <textarea
          value={raw}
          placeholder="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
          rows={5}
          onChange={(e) => {
            setRaw(e.target.value);
            setDims("");
          }}
          className="w-full font-mono text-xs"
        />
      </Field>
      {src ? (
        <div className="space-y-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt="Decoded Base64 preview"
            onLoad={(e) =>
              setDims(`${e.currentTarget.naturalWidth} × ${e.currentTarget.naturalHeight} px`)
            }
            className="mx-auto max-h-72 rounded-lg border border-stone-200 bg-white object-contain"
          />
          {dims ? <p className="font-mono text-xs text-stone-500">Dimensions: {dims}</p> : null}
          <PrimaryButton onClick={() => downloadUrl(src, "decoded-image.png")}>
            <Download className="h-4 w-4" />
            Download Image
          </PrimaryButton>
        </div>
      ) : null}
    </ToolSurface>
  );
}

export function FaviconGenerator() {
  const [size, setSize] = useState(64);
  return (
    <PremiumToolCard
      title="Favicon Generator"
      description="Convert any square or rectangular logo into a crisp PNG favicon."
      buttonText="Generate Favicon"
      accept="image/*"
      accentColor="orange"
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        const scale = Math.max(size / bmp.width, size / bmp.height);
        const w = bmp.width * scale;
        const h = bmp.height * scale;
        ctx.drawImage(bmp, (size - w) / 2, (size - h) / 2, w, h);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: `favicon-${size}x${size}.png`,
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Output size", value: `${size} × ${size} px` }],
        };
      }}
    >
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-stone-600">Favicon size</label>
        <div className="flex gap-2">
          {[32, 64, 180, 512].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`flex-1 rounded-lg border py-2 text-xs font-bold ${
                size === s ? "border-stone-900 bg-stone-900 text-white" : "border-stone-200 bg-white text-stone-700"
              }`}
            >
              {s}px
            </button>
          ))}
        </div>
      </div>
    </PremiumToolCard>
  );
}

export function ImageFlipper() {
  const [mode, setMode] = useState<"h" | "v">("h");

  return (
    <PremiumToolCard
      title="Flip Image"
      description="Mirror your image horizontally or vertically with zero quality loss."
      buttonText="Flip Image"
      accept="image/*"
      accentColor="cyan"
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const c = document.createElement("canvas");
        c.width = bmp.width;
        c.height = bmp.height;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        if (mode === "h") {
          ctx.translate(c.width, 0);
          ctx.scale(-1, 1);
        } else {
          ctx.translate(0, c.height);
          ctx.scale(1, -1);
        }
        ctx.drawImage(bmp, 0, 0);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: "toolkitpro-flip.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Direction", value: mode === "h" ? "Horizontal" : "Vertical" }],
        };
      }}
    >
      <div className="flex gap-2">
        {(
          [
            ["h", "Horizontal Mirror"],
            ["v", "Vertical Flip"],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setMode(val)}
            className={`flex-1 rounded-xl border py-2.5 text-xs font-bold ${
              mode === val ? "border-stone-900 bg-stone-900 text-white" : "border-stone-200 bg-white text-stone-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </PremiumToolCard>
  );
}

export function ImageRotator() {
  const [deg, setDeg] = useState(90);

  return (
    <PremiumToolCard
      title="Rotate Image"
      description="Rotate photos clockwise by 90°, 180°, or 270° cleanly."
      buttonText="Rotate Image"
      accept="image/*"
      accentColor="amber"
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const rad = (deg * Math.PI) / 180;
        const sin = Math.abs(Math.sin(rad));
        const cos = Math.abs(Math.cos(rad));
        const w = Math.round(bmp.width * cos + bmp.height * sin);
        const h = Math.round(bmp.width * sin + bmp.height * cos);
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        ctx.translate(w / 2, h / 2);
        ctx.rotate(rad);
        ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: "toolkitpro-rotated.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Rotated", value: `${deg}°` }],
        };
      }}
    >
      <div className="flex gap-2">
        {[90, 180, 270].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setDeg(a)}
            className={`flex-1 rounded-xl border py-2.5 text-sm font-bold ${
              deg === a ? "border-stone-900 bg-stone-900 text-white" : "border-stone-200 bg-white text-stone-700"
            }`}
          >
            {a}°
          </button>
        ))}
      </div>
    </PremiumToolCard>
  );
}

export function ColorPickImage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasImg, setHasImg] = useState(false);
  const [hex, setHex] = useState("#E5322D");
  const [rgbStr, setRgbStr] = useState("rgb(229, 50, 45)");
  const [history, setHistory] = useState<string[]>([]);

  const onFile = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    createImageBitmap(f).then((bmp) => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const scale = Math.min(640 / bmp.width, 420 / bmp.height, 1);
      c.width = Math.round(bmp.width * scale);
      c.height = Math.round(bmp.height * scale);
      ctx.drawImage(bmp, 0, 0, c.width, c.height);
      bmp.close();
      setHasImg(true);
    });
  };

  const pick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const rect = c.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * c.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * c.height);
    const px = ctx.getImageData(x, y, 1, 1).data;
    const [r, g, b] = [px[0], px[1], px[2]];
    const nextHex = "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
    setHex(nextHex);
    setRgbStr(`rgb(${r}, ${g}, ${b})`);
    setHistory((prev) => [nextHex, ...prev.filter((h) => h !== nextHex)].slice(0, 8));
  };

  return (
    <ToolSurface title="Image Color Picker & Palette Eyedropper">
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50/70 px-4 py-5 text-sm font-semibold text-stone-700 transition hover:border-[#E5322D] hover:bg-white">
        <Pipette className="h-4 w-4 text-[#E5322D]" />
        {hasImg ? "Upload a different image" : "Upload an image to sample pixel colors"}
        <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files)} className="hidden" />
      </label>

      <div className="grid gap-5 md:grid-cols-12">
        <div className="flex items-center justify-center rounded-xl border border-stone-200 bg-stone-100/70 p-3 md:col-span-8">
          <canvas
            ref={canvasRef}
            onClick={pick}
            className={`max-h-[420px] max-w-full cursor-crosshair rounded-lg shadow-subtle ${hasImg ? "block" : "hidden"}`}
          />
          {!hasImg ? (
            <p className="py-12 text-xs text-stone-500">Click anywhere on your uploaded image to sample exact HEX &amp; RGB values.</p>
          ) : null}
        </div>

        <div className="space-y-3 md:col-span-4">
          <div className="h-24 w-full rounded-xl border border-stone-200 shadow-subtle" style={{ backgroundColor: hex }} />
          <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3 py-2">
            <span className="font-mono text-xs font-bold text-stone-900">{hex}</span>
            <CopyButton text={hex} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3 py-2">
            <span className="font-mono text-xs text-stone-700">{rgbStr}</span>
            <CopyButton text={rgbStr} />
          </div>
          {history.length > 0 ? (
            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase text-stone-500">Sampled Palette</p>
              <div className="flex flex-wrap gap-1.5">
                {history.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setHex(c)}
                    title={c}
                    className="h-7 w-7 rounded-lg border border-stone-300 shadow-subtle"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </ToolSurface>
  );
}

export function ImageGrayscale() {
  return (
    <PremiumToolCard
      title="Image Grayscale"
      description="Convert color photographs into crisp black-and-white PNGs."
      buttonText="Convert to Grayscale"
      accept="image/*"
      accentColor="indigo"
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const c = document.createElement("canvas");
        c.width = bmp.width;
        c.height = bmp.height;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        ctx.drawImage(bmp, 0, 0);
        bmp.close();
        const imgData = ctx.getImageData(0, 0, c.width, c.height);
        for (let i = 0; i < imgData.data.length; i += 4) {
          const g = 0.299 * imgData.data[i] + 0.587 * imgData.data[i + 1] + 0.114 * imgData.data[i + 2];
          imgData.data[i] = imgData.data[i + 1] = imgData.data[i + 2] = g;
        }
        ctx.putImageData(imgData, 0, 0);
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: "toolkitpro-grayscale.png",
          originalSize: f.size,
          outputSize: blob.size,
        };
      }}
    />
  );
}

export function RoundedImageMask() {
  const [r, setR] = useState(32);

  return (
    <PremiumToolCard
      title="Rounded Corners PNG"
      description="Apply smooth rounded corners and export as a transparent PNG."
      buttonText="Apply Rounded Corners"
      accept="image/*"
      accentColor="rose"
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const c = document.createElement("canvas");
        c.width = bmp.width;
        c.height = bmp.height;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        const rad = Math.min(r, bmp.width / 2, bmp.height / 2);
        const w = bmp.width;
        const h = bmp.height;
        ctx.beginPath();
        ctx.moveTo(rad, 0);
        ctx.lineTo(w - rad, 0);
        ctx.quadraticCurveTo(w, 0, w, rad);
        ctx.lineTo(w, h - rad);
        ctx.quadraticCurveTo(w, h, w - rad, h);
        ctx.lineTo(rad, h);
        ctx.quadraticCurveTo(0, h, 0, h - rad);
        ctx.lineTo(0, rad);
        ctx.quadraticCurveTo(0, 0, rad, 0);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(bmp, 0, 0);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        const url = URL.createObjectURL(blob);
        return {
          downloadUrl: url,
          previewUrl: url,
          fileName: "toolkitpro-rounded.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Corner radius", value: `${r} px` }],
        };
      }}
    >
      <Field label={`Corner Radius (${r} px)`}>
        <input type="range" min={4} max={240} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full" />
      </Field>
    </PremiumToolCard>
  );
}

export function QrCodeGenerator() {
  const [text, setText] = useState("https://toolkitpro.org");
  const [size, setSize] = useState(320);
  const [fg, setFg] = useState("#111827");
  const [bg, setBg] = useState("#ffffff");
  const [ec, setEc] = useState<"L" | "M" | "Q" | "H">("M");
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [svgStr, setSvgStr] = useState<string>("");

  useEffect(() => {
    let active = true;
    if (!text.trim()) {
      setDataUrl(null);
      setSvgStr("");
      return;
    }
    const opts = {
      width: size,
      margin: 2,
      errorCorrectionLevel: ec,
      color: { dark: fg, light: bg },
    };
    Promise.all([
      QRCode.toDataURL(text, opts),
      QRCode.toString(text, { ...opts, type: "svg" }),
    ])
      .then(([png, svg]) => {
        if (!active) return;
        setDataUrl(png);
        setSvgStr(svg);
      })
      .catch(() => {
        if (active) setDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [text, size, fg, bg, ec]);

  const downloadSvg = () => {
    if (!svgStr) return;
    const blob = new Blob([svgStr], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    downloadUrl(url, "toolkitpro-qr.svg");
    URL.revokeObjectURL(url);
  };

  return (
    <ToolSurface title="QR Code Generator (PNG & SVG)">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-7">
          <Field label="URL, Text, Wi-Fi or Contact Content">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              className="w-full font-mono text-sm"
              placeholder="https://toolkitpro.org"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Field label="Size">
              <select value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full">
                <option value={256}>256px</option>
                <option value={320}>320px</option>
                <option value={512}>512px</option>
                <option value={1024}>1024px</option>
              </select>
            </Field>
            <Field label="Error Correction">
              <select value={ec} onChange={(e) => setEc(e.target.value as typeof ec)} className="w-full">
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
            </Field>
            <Field label="Foreground">
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-full cursor-pointer rounded-lg border border-stone-200 p-1" />
            </Field>
            <Field label="Background">
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-full cursor-pointer rounded-lg border border-stone-200 p-1" />
            </Field>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-200 bg-stone-50/80 p-5 md:col-span-5">
          {dataUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dataUrl} alt="Generated QR code" className="h-48 w-48 rounded-xl border border-stone-200 bg-white p-2 shadow-subtle" />
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <PrimaryButton onClick={() => downloadUrl(dataUrl, "toolkitpro-qr.png")}>
                  <Download className="h-4 w-4" />
                  PNG
                </PrimaryButton>
                <button
                  type="button"
                  onClick={downloadSvg}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50"
                >
                  <Download className="h-4 w-4" />
                  SVG
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-stone-500">Enter text or a URL to generate a live QR code.</p>
          )}
        </div>
      </div>
    </ToolSurface>
  );
}