"use client";

import imageCompression from "browser-image-compression";
import { useRef, useState } from "react";
// ui-shell kept only for the 3 tools incompatible with PremiumToolCard
import { PrimaryButton, ToolSurface } from "../ui-shell";
import PremiumToolCard from "@/components/PremiumToolCard";
import * as QRCode from "qrcode";

// ─── Shared helper ─────────────────────────────────────────────────────────────

function downloadUrl(url: string, name: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
}

/** Draw a bitmap onto a canvas and return a Blob. */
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
  if (fillWhite) { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  return new Promise<Blob>((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), type),
  );
}

// ─── Tools ────────────────────────────────────────────────────────────────────

export function ImageCompressor() {
  const [q, setQ] = useState(0.75);

  return (
    <PremiumToolCard
      title="Compress Image"
      description="Reduce image file size while preserving quality."
      buttonText="Compress Image"
      accept="image/*"
      accentColor="blue"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
      onProcess={async (file) => {
        const f = file as File;
        const out = await imageCompression(f, {
          maxWidthOrHeight: 2400,
          initialQuality: q,
          useWebWorker: true,
        });
        return {
          downloadUrl: URL.createObjectURL(out),
          fileName: "toolkitpro-compressed.jpg",
          originalSize: f.size,
          outputSize: out.size,
        };
      }}
    >
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-semibold text-slate-600">
          <span>JPEG quality</span>
          <span>{Math.round(q * 100)}%</span>
        </div>
        <input
          type="range" min={0.4} max={0.95} step={0.05} value={q}
          onChange={(e) => setQ(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
      </div>
    </PremiumToolCard>
  );
}

export function ImageResizer() {
  const [w, setW] = useState("800");

  return (
    <PremiumToolCard
      title="Resize Image"
      description="Resize to a target width, preserving aspect ratio."
      buttonText="Resize Image"
      accept="image/*"
      accentColor="emerald"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
      onProcess={async (file) => {
        const f = file as File;
        const width = parseInt(w, 10) || 800;
        const bmp = await createImageBitmap(f);
        const ratio = width / bmp.width;
        const height = Math.round(bmp.height * ratio);
        const c = document.createElement("canvas");
        c.width = width;
        c.height = height;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        ctx.drawImage(bmp, 0, 0, width, height);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/jpeg", 0.9),
        );
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "toolkitpro-resized.jpg",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Dimensions", value: `${width} × ${height} px` }],
        };
      }}
    >
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-600">Target width (px)</label>
        <input
          value={w}
          onChange={(e) => setW(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
    </PremiumToolCard>
  );
}

export function ImageCropper() {
  const [l, setL] = useState(0);
  const [t, setT] = useState(0);
  const [cw, setCw] = useState(200);
  const [ch, setCh] = useState(200);

  return (
    <PremiumToolCard
      title="Crop Image"
      description="Crop your image to exact pixel coordinates."
      buttonText="Crop & Download PNG"
      accept="image/*"
      accentColor="violet"
      features={["Pixel Precise", "Lightning Fast", "100% Free"]}
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const c = document.createElement("canvas");
        c.width = cw;
        c.height = ch;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        ctx.drawImage(bmp, l, t, cw, ch, 0, 0, cw, ch);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "toolkitpro-crop.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Crop size", value: `${cw} × ${ch} px` }],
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
          <div key={label} className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">{label}</label>
            <input
              type="number"
              value={val}
              onChange={(e) => set(+e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>
    </PremiumToolCard>
  );
}

export const PngToJpg = () => (
  <PremiumToolCard
    title="PNG → JPG"
    description="Convert PNG images to JPG format. Transparency becomes white."
    buttonText="Convert to JPG"
    accept="image/png"
    accentColor="blue"
    features={["Secure & Private", "Lightning Fast", "100% Free"]}
    onProcess={async (file) => {
      const f = file as File;
      const bmp = await createImageBitmap(f);
      const blob = await bitmapToBlob(bmp, "image/jpeg", true);
      return {
        downloadUrl: URL.createObjectURL(blob),
        fileName: "toolkitpro.jpg",
        originalSize: f.size,
        outputSize: blob.size,
      };
    }}
  />
);

export const JpgToPng = () => (
  <PremiumToolCard
    title="JPG → PNG"
    description="Convert JPG images to lossless PNG format."
    buttonText="Convert to PNG"
    accept="image/jpeg"
    accentColor="emerald"
    features={["Secure & Private", "Lightning Fast", "100% Free"]}
    onProcess={async (file) => {
      const f = file as File;
      const bmp = await createImageBitmap(f);
      const blob = await bitmapToBlob(bmp, "image/png");
      return {
        downloadUrl: URL.createObjectURL(blob),
        fileName: "toolkitpro.png",
        originalSize: f.size,
        outputSize: blob.size,
      };
    }}
  />
);

export const WebpConverter = () => (
  <PremiumToolCard
    title="WebP → PNG"
    description="Convert WebP images to universally supported PNG."
    buttonText="Convert to PNG"
    accept="image/webp"
    accentColor="violet"
    features={["Secure & Private", "Lightning Fast", "100% Free"]}
    onProcess={async (file) => {
      const f = file as File;
      const bmp = await createImageBitmap(f);
      const blob = await bitmapToBlob(bmp, "image/png");
      return {
        downloadUrl: URL.createObjectURL(blob),
        fileName: "toolkitpro.png",
        originalSize: f.size,
        outputSize: blob.size,
      };
    }}
  />
);

export function ImageToBase64() {
  const [out, setOut] = useState("");

  return (
    <div>
      <PremiumToolCard
        title="Image to Base64"
        description="Convert any image to a Base64-encoded data URL string."
        buttonText="Convert to Base64"
        accept="image/*"
        accentColor="amber"
        features={["Secure & Private", "Instant", "100% Free"]}
        onProcess={async (file) => {
          const f = file as File;
          const b64 = await new Promise<string>((res, rej) => {
            const r = new FileReader();
            r.onload = () => res(String(r.result));
            r.onerror = rej;
            r.readAsDataURL(f);
          });
          setOut(b64);
          const blob = new Blob([b64], { type: "text/plain" });
          return {
            downloadUrl: URL.createObjectURL(blob),
            fileName: "toolkitpro-base64.txt",
            originalSize: f.size,
            outputSize: blob.size,
            stats: [{ label: "Characters", value: b64.length.toLocaleString() }],
          };
        }}
      />
      {out && (
        <textarea
          readOnly
          value={out}
          rows={4}
          className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs"
        />
      )}
    </div>
  );
}

export function Base64ToImage() {
  const [src, setSrc] = useState<string | null>(null);
  return (
    <ToolSurface title="Base64 preview">
      <textarea
        placeholder="data:image/png;base64,..."
        rows={3}
        onChange={(e) => setSrc(e.target.value.trim())}
        className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs"
      />
      {src?.startsWith("data:") ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="mt-4 max-h-64 rounded border" />
      ) : null}
      {src?.startsWith("data:") ? (
        <PrimaryButton onClick={() => downloadUrl(src, "toolkitpro-decode.png")} className="mt-3">
          Download
        </PrimaryButton>
      ) : null}
    </ToolSurface>
  );
}

export function FaviconGenerator() {
  return (
    <PremiumToolCard
      title="Favicon Generator"
      description="Convert any image into a centered 64×64 PNG favicon."
      buttonText="Generate Favicon"
      accept="image/*"
      accentColor="orange"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const s = 64;
        const c = document.createElement("canvas");
        c.width = s;
        c.height = s;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");
        const scale = Math.max(s / bmp.width, s / bmp.height);
        const w = bmp.width * scale;
        const h = bmp.height * scale;
        ctx.drawImage(bmp, (s - w) / 2, (s - h) / 2, w, h);
        bmp.close();
        const blob = await new Promise<Blob>((res, rej) =>
          c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"),
        );
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "favicon-64.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Output size", value: "64 × 64 px" }],
        };
      }}
    />
  );
}

export function ImageFlipper() {
  const [mode, setMode] = useState<"h" | "v">("h");

  return (
    <PremiumToolCard
      title="Flip Image"
      description="Flip your image horizontally or vertically."
      buttonText="Flip Image"
      accept="image/*"
      accentColor="cyan"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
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
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "toolkitpro-flip.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Direction", value: mode === "h" ? "Horizontal" : "Vertical" }],
        };
      }}
    >
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-600">Flip direction</label>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as "h" | "v")}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        >
          <option value="h">Horizontal</option>
          <option value="v">Vertical</option>
        </select>
      </div>
    </PremiumToolCard>
  );
}

export function ImageRotator() {
  const [deg, setDeg] = useState(90);

  return (
    <PremiumToolCard
      title="Rotate Image"
      description="Rotate your image by 90°, 180°, or 270°."
      buttonText="Rotate Image"
      accept="image/*"
      accentColor="amber"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
      onProcess={async (file) => {
        const f = file as File;
        const bmp = await createImageBitmap(f);
        const rad = (deg * Math.PI) / 180;
        const sin = Math.abs(Math.sin(rad));
        const cos = Math.abs(Math.cos(rad));
        const w = bmp.width * cos + bmp.height * sin;
        const h = bmp.width * sin + bmp.height * cos;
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
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "toolkitpro-rot.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Rotated", value: `${deg}°` }],
        };
      }}
    >
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-600">Rotation angle</label>
        <select
          value={deg}
          onChange={(e) => setDeg(Number(e.target.value))}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        >
          <option value={90}>90°</option>
          <option value={180}>180°</option>
          <option value={270}>270°</option>
        </select>
      </div>
    </PremiumToolCard>
  );
}

export function ColorPickImage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hex, setHex] = useState("#000000");
  const onFile = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    createImageBitmap(f).then((bmp) => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const scale = Math.min(280 / bmp.width, 280 / bmp.height, 1);
      c.width = bmp.width * scale;
      c.height = bmp.height * scale;
      ctx.drawImage(bmp, 0, 0, c.width, c.height);
      bmp.close();
    });
  };
  const pick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;
    const px = ctx.getImageData(x, y, 1, 1).data;
    const r = px[0]; const g = px[1]; const b = px[2];
    setHex("#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join(""));
  };
  return (
    <ToolSurface title="Pick color">
      <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files)} className="block w-full text-sm file:rounded-lg file:border-0 file:bg-sky-50 file:px-3 file:py-2" />
      <canvas ref={canvasRef} onClick={pick} className="mt-4 max-w-full cursor-crosshair rounded border" />
      <p className="mt-2 font-mono text-sm">{hex}</p>
    </ToolSurface>
  );
}

export function ImageGrayscale() {
  return (
    <PremiumToolCard
      title="Convert to Grayscale"
      description="Remove all color from your image and save as PNG."
      buttonText="Convert to Grayscale"
      accept="image/*"
      accentColor="indigo"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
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
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "toolkitpro-gray.png",
          originalSize: f.size,
          outputSize: blob.size,
        };
      }}
    />
  );
}

export function RoundedImageMask() {
  const [r, setR] = useState(24);

  return (
    <PremiumToolCard
      title="Rounded Corners PNG"
      description="Add rounded corners to your image and export as transparent PNG."
      buttonText="Apply Rounded Corners"
      accept="image/*"
      accentColor="rose"
      features={["Secure & Private", "Lightning Fast", "100% Free"]}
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
        return {
          downloadUrl: URL.createObjectURL(blob),
          fileName: "toolkitpro-rounded.png",
          originalSize: f.size,
          outputSize: blob.size,
          stats: [{ label: "Corner radius", value: `${r} px` }],
        };
      }}
    >
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-600">Corner radius (px)</label>
        <input
          type="number"
          value={r}
          onChange={(e) => setR(+e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
    </PremiumToolCard>
  );
}

export function QrCodeGenerator() {
  const [text, setText] = useState("https://toolkitpro.org");
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const gen = async () => {
    const url = await QRCode.toDataURL(text, { width: 240, margin: 2, errorCorrectionLevel: "M" });
    setDataUrl(url);
  };
  return (
    <ToolSurface title="QR code">
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
      <PrimaryButton onClick={() => void gen()} className="mt-3">Generate</PrimaryButton>
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={dataUrl} alt="QR" className="mt-4 h-48 w-48 rounded border bg-white p-2" />
      ) : null}
      {dataUrl ? (
        <PrimaryButton onClick={() => downloadUrl(dataUrl, "toolkitpro-qr.png")} className="mt-2">Download PNG</PrimaryButton>
      ) : null}
    </ToolSurface>
  );
}