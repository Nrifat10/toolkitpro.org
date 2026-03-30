import { ContactForm } from "@/components/contact/ContactForm";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export const metadata = {
  title: `Contact ${SITE_NAME}`,
  description: `Contact ${SITE_NAME} for questions, feedback, or legal notices. Reach us at hello@${SITE_DOMAIN} or legal@${SITE_DOMAIN}.`,
};

const hello = `hello@${SITE_DOMAIN}`;
const legal = `legal@${SITE_DOMAIN}`;

export default function ContactPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Contact us</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 sm:text-xl">
            Have a question or feedback? We&apos;d love to hear from you.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10 lg:items-start">
          <section
            className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
            aria-labelledby="contact-form-heading"
          >
            <h2 id="contact-form-heading" className="text-lg font-semibold text-slate-900">
              Send a message
            </h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </section>

          <aside
            className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
            aria-labelledby="contact-info-heading"
          >
            <h2 id="contact-info-heading" className="text-lg font-semibold text-slate-900">
              Contact information
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              We read every message and aim to reply as soon as we can.
            </p>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-100 to-violet-100 text-violet-700"
                  aria-hidden
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800">General</p>
                  <a
                    className="mt-1 block break-all text-violet-700 underline decoration-violet-200 underline-offset-2 transition hover:text-violet-900"
                    href={`mailto:${hello}`}
                  >
                    {hello}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">Questions, suggestions, and support</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
                  aria-hidden
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800">Legal</p>
                  <a
                    className="mt-1 block break-all text-violet-700 underline decoration-violet-200 underline-offset-2 transition hover:text-violet-900"
                    href={`mailto:${legal}`}
                  >
                    {legal}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">Privacy, terms, and formal notices</p>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
