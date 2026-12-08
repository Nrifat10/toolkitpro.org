import Link from "next/link";
import { CheckCircle2, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Changelog & Release Notes`,
  description: `Track platform redesigns, performance improvements, and new browser utilities on ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/releases` },
};

const RELEASES = [
  {
    version: "2.0.0",
    date: "December 2026",
    status: "Latest",
    title: "Complete A-to-Z Redesign, Speed Overhaul & Command Palette",
    description: "Rebuilt from the ground up for faster loads, cleaner workspaces, and genuinely useful tool guides.",
    icon: Sparkles,
    changes: [
      "Redesigned the entire UI with Plus Jakarta Sans, Inter, and JetBrains Mono self-hosted typography and a calm studio aesthetic.",
      "Added instant ⌘K Command Palette search, hero quick-launch, and browser-saved Favorites & Recent Tools.",
      "Code-split all 8 tool categories with dynamic loading and tree-shaken icons to cut client JavaScript payload dramatically.",
      "Upgraded developer, SEO, and text tools with one-click Copy buttons, true XML indentation, UTF-8 Base64/JWT decoding, and realistic Google SERP previews.",
      "Overhauled technical SEO: aligned breadcrumbs, added HowTo & CollectionPage JSON-LD, and replaced boilerplate copy with practical category guides.",
    ],
  },
  {
    version: "1.1.0",
    date: "March 2026",
    status: "Previous",
    title: "Privacy & Client-Side Processing Standards",
    description: "Strengthened client-side execution guarantees and legal transparency.",
    icon: ShieldCheck,
    changes: [
      "Published Privacy Policy, Terms of Use, and cookie preference controls.",
      "Verified browser-local processing across PDF and image utilities.",
    ],
  },
  {
    version: "1.0.0",
    date: "March 2026",
    status: "Initial",
    title: "Initial Launch",
    description: "Launched ToolkitPro with 126+ utilities across 8 categories.",
    icon: Rocket,
    changes: [
      "Shipped PDF, Image, SEO, Developer, Text, Calculator, Converter, and Business tools.",
    ],
  },
];

export default function ReleaseNotesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
          Changelog
        </h1>
        <p className="mt-2.5 text-base text-stone-600">
          Product updates, performance milestones, and new tools shipped to {SITE_NAME}.
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {RELEASES.map((release) => {
          const Icon = release.icon;
          return (
            <article
              key={release.version}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                    release.status === "Latest"
                      ? "bg-stone-900 text-white"
                      : "bg-stone-100 text-stone-600"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  v{release.version}
                </span>
                <time className="text-xs font-medium text-stone-500">{release.date}</time>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-stone-950">{release.title}</h2>
              <p className="mt-1.5 text-sm text-stone-600">{release.description}</p>

              <ul className="mt-5 space-y-2.5 border-t border-stone-100 pt-5">
                {release.changes.map((change) => (
                  <li key={change} className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl border border-stone-200 bg-stone-900 p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
        <div>
          <h3 className="font-display text-lg font-bold">Need a tool that isn&apos;t here yet?</h3>
          <p className="mt-1 text-sm text-stone-300">Send us a quick suggestion and we&apos;ll prioritize it.</p>
        </div>
        <Link
          href="/contact"
          className="mt-4 inline-flex rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-stone-950 transition hover:bg-stone-100 sm:mt-0"
        >
          Request a tool
        </Link>
      </div>
    </div>
  );
}