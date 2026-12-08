import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="rounded-full border border-stone-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-stone-600">
        404 · Page Not Found
      </span>
      <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
        We couldn&apos;t find that tool
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
        The link may have moved or been mistyped. Browse all 126+ browser utilities or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          <Search className="h-4 w-4" />
          Browse all tools
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </div>
  );
}
