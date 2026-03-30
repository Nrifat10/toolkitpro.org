import { SITE_NAME, SITE_URL } from "@/lib/site"; // SITE_DOMAIN সরানো হয়েছে কারণ এটি ব্যবহার হয়নি
import { Rocket, ShieldCheck, Stars, CheckCircle2 } from "lucide-react"; // Zap সরানো হয়েছে
import Link from "next/link";

export const metadata = {
  title: `Release Notes & Updates - ${SITE_NAME}`,
  description: `Keep track of the latest features, bug fixes, and performance improvements on ${SITE_NAME}. Our journey to build the ultimate utility hub.`,
  alternates: {
    canonical: `${SITE_URL}/releases`,
  },
};

const RELEASES = [
  {
    version: "1.2.0",
    date: "March 30, 2026",
    status: "Latest",
    title: "UI Refresh & Smart Badges",
    description: "Major visual update focused on tool discovery and user interaction.",
    icon: <Stars className="h-5 w-5 text-amber-500" />,
    changes: [
      "Added 'HOT' and 'NEW' dynamic badges for popular and recently added tools.",
      "Introduced category-specific Lucide icons for all 125+ utility cards.",
      "Implemented smooth Accordion-style FAQs for better readability on mobile.",
      "Fixed hydration errors on legal pages for improved browser compatibility.",
    ],
  },
  {
    version: "1.1.0",
    date: "March 20, 2026",
    status: "Stable",
    title: "Security & Legal Compliance",
    description: "Updated privacy standards and optimized server-to-client hydration.",
    icon: <ShieldCheck className="h-5 w-5 text-emerald-500" />,
    changes: [
      "Added professional Privacy Policy and Terms of Use with AdSense compliance.",
      "Launched 'Cookie Consent' banner for GDPR and CCPA transparency.",
      "Optimized Core Web Vitals (LCP/FID) for faster tool loading times.",
      "Enhanced client-side processing to ensure zero data storage on servers.",
    ],
  },
  {
    version: "1.0.0",
    date: "March 01, 2026",
    status: "Initial",
    title: "The Grand Launch",
    description: "Official public release of ToolkitPro with over 100+ browser-based tools.",
    icon: <Rocket className="h-5 w-5 text-blue-600" />,
    changes: [
      "Released 100+ tools across PDF, Image, SEO, and Developer categories.",
      "Full mobile-responsive UI designed for speed and simplicity.",
      "Implemented instant real-time search across the entire tool directory.",
      "Global footer with SEO-optimized internal linking structure.",
    ],
  },
];

export default function ReleaseNotesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Release Notes
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto">
            Updates, improvements, and new tools. See how we&apos;re evolving to make your digital workflow easier.
          </p>
        </div>
      </section>

      {/* Main Timeline Section */}
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="relative space-y-16 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-slate-200 before:to-transparent">
          {RELEASES.map((release) => (
            <article key={release.version} className="relative flex items-start gap-8 group">
              {/* Timeline Icon */}
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-slate-100 shadow-sm group-hover:border-blue-500 transition-all duration-300 z-10">
                {release.icon}
              </div>

              <div className="ml-12 w-full">
                <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                      release.status === 'Latest' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      v{release.version}
                    </span>
                    <time className="text-sm font-semibold text-slate-400" dateTime={release.date}>
                      {release.date}
                    </time>
                  </div>
                </header>

                <div className="mt-3">
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {release.title}
                  </h2>
                  <p className="mt-2 text-slate-500 leading-relaxed italic">
                    &ldquo;{release.description}&rdquo;
                  </p>
                  
                  <ul className="mt-6 grid gap-4">
                    {release.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/50 border border-transparent hover:border-slate-100 hover:bg-white transition-all">
                        <CheckCircle2 className="h-5 w-5 mt-0.5 text-blue-500 shrink-0" />
                        <span className="text-slate-700 text-sm leading-relaxed">{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-24 p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-center text-white shadow-xl shadow-blue-100">
          <h3 className="text-xl font-bold">Have a feature request?</h3>
          <p className="mt-2 text-blue-100 text-sm">We build tools based on your feedback. Tell us what we should build next.</p>
          <Link href="/contact" className="mt-6 inline-block bg-white text-blue-600 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
            Contact Support
          </Link>
        </div>
      </main>
    </div>
  );
}