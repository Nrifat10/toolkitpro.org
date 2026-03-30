import Link from "next/link";
import { ALL_TOOLS } from "@/data/tools";
import { SITE_NAME } from "@/lib/site";

export default function NotFound() {
  const suggest = ALL_TOOLS.filter((t) => t.popular).slice(0, 6);
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-medium text-violet-600">404</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">That URL may have moved. Search from the homepage or try a popular tool.</p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
      >
        Back to {SITE_NAME}
      </Link>
      <div className="mt-10 text-left">
        <p className="text-xs font-semibold uppercase text-slate-500">Popular</p>
        <ul className="mt-3 space-y-2 text-sm">
          {suggest.map((t) => (
            <li key={t.slug}>
              <Link href={`/tools/${t.slug}`} className="text-violet-700 hover:underline">
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
