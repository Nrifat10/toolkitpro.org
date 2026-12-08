import Link from "next/link";
import { ArrowRight, Lock, Layers, Zap } from "lucide-react";
import { ALL_TOOLS } from "@/data/tools";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn how ${SITE_NAME} (${SITE_DOMAIN}) delivers ${ALL_TOOLS.length}+ fast, privacy-first browser utilities with zero file uploads.`,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
          About {SITE_NAME}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600 sm:text-lg">
          A fast, privacy-first suite of {ALL_TOOLS.length}+ browser utilities designed to eliminate bloated installers and upload queues.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle">
          <Lock className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          <h2 className="mt-4 font-display text-base font-bold text-stone-950">Local Processing</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            PDFs, images, text, and developer payloads are processed directly inside your browser—never uploaded to our servers.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle">
          <Zap className="h-5 w-5 text-blue-600" aria-hidden="true" />
          <h2 className="mt-4 font-display text-base font-bold text-stone-950">Zero Friction</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            No sign-up walls, no trial watermarks, and instant keyboard search (⌘K) so you finish work in seconds.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle">
          <Layers className="h-5 w-5 text-stone-700" aria-hidden="true" />
          <h2 className="mt-4 font-display text-base font-bold text-stone-950">{ALL_TOOLS.length}+ Tools</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Covering PDF, Image, SEO, Developer, Text, Calculators, Converters, and Business documents in one cohesive workspace.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-8">
        <h2 className="font-display text-xl font-bold text-stone-950">Our philosophy</h2>
        <div className="mt-4 space-y-4 text-sm leading-7 text-stone-700 sm:text-[15px]">
          <p>
            Most everyday digital tasks—merging two PDFs, compressing a product photo, checking a Google SERP snippet, formatting JSON, or exporting a quick client invoice—should not require installing a 500 MB desktop app or uploading private files to an unknown backend.
          </p>
          <p>
            {SITE_NAME} builds focused, lightweight web tools powered by modern browser APIs like HTML5 Canvas, Web Crypto, and client-side PDF assembly. Every page is engineered for fast loads, clear typography, and immediate utility.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-6">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            Browse all tools
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
          >
            Suggest a tool
          </Link>
        </div>
      </div>
    </div>
  );
}