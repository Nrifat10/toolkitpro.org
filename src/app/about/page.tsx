import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `About ${SITE_NAME} - Your Professional Utility Hub`,
  description: `Learn more about ${SITE_NAME} on ${SITE_DOMAIN}: Our mission is to provide fast, secure, and privacy-first digital tools for professionals and creators worldwide.`,
  // এই অংশটুকু একদম পারফেক্টলি ফিক্স করা হয়েছে
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
      {/* Header Section */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          About <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{SITE_NAME}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
          Simplifying the web, one tool at a time.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {/* Left Side: Mission & Vision */}
        <div className="space-y-6 text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
            <p className="mt-3 leading-relaxed">
              {SITE_NAME} is a modular toolkit built for people who live in browsers. Whether you are merging PDFs,
              tightening SEO snippets, estimating invoices, or converting units between meetings, our goal is simple: 
              <strong> fewer tabs, less friction, and faster results.</strong>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Privacy First Approach</h2>
            <p className="mt-3 leading-relaxed">
              We bias toward <strong>client-side processing</strong> whenever possible. This means your sensitive data 
              stays in your browser and is never sent to a network unless absolutely necessary. Transparency and security 
              are the core of our productivity software.
            </p>
          </section>
        </div>

        {/* Right Side: Why Choose Us */}
        <div className="rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Why {SITE_NAME}?</h2>
          <ul className="mt-4 space-y-4 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">1</span>
              <span><strong>125+ Specialized Tools:</strong> Covering PDF, Image, SEO, and Developer needs.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">2</span>
              <span><strong>Core Web Vitals Optimized:</strong> Lightweight pages that load instantly on any device.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">3</span>
              <span><strong>Structured for Clarity:</strong> No keyword stuffing—just honest documentation and real answers.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-16 border-t border-slate-200 pt-10 text-center">
        <p className="text-slate-500">
          Interested in learning more or have a tool request? 
          <br />
          Contact us at <a href="mailto:hello@toolkitpro.org" className="font-semibold text-blue-600 hover:underline">hello@toolkitpro.org</a>
        </p>
        <p className="mt-4 text-sm text-slate-600">
          Primary domain:{" "}
          <a className="font-medium text-indigo-600 underline" href={SITE_URL}>
            {SITE_URL}
          </a>
        </p>
      </div>
    </div>
  );
}