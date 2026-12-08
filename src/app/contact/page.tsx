import { Mail, FileText } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Contact ${SITE_NAME}`,
  description: `Contact ${SITE_NAME} for tool requests, bug reports, or legal notices at hello@${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact` },
};

const hello = `hello@${SITE_DOMAIN}`;
const legal = `legal@${SITE_DOMAIN}`;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
          Contact us
        </h1>
        <p className="mt-3 text-base text-stone-600 sm:text-lg">
          Have a tool request, found a bug, or need support? Send us a note.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <section
          className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-8 lg:col-span-7"
          aria-labelledby="contact-form-heading"
        >
          <h2 id="contact-form-heading" className="font-display text-lg font-bold text-stone-950">
            Send a message
          </h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </section>

        <aside
          className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-8 lg:col-span-5"
          aria-labelledby="contact-info-heading"
        >
          <h2 id="contact-info-heading" className="font-display text-lg font-bold text-stone-950">
            Direct email
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            We review every suggestion and bug report to prioritize what we build next.
          </p>
          <ul className="mt-6 space-y-5">
            <li className="flex gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-stone-900">General & Tool Requests</p>
                <a className="mt-0.5 block break-all text-sm font-medium text-blue-700 hover:underline" href={`mailto:${hello}`}>
                  {hello}
                </a>
                <p className="mt-1 text-xs text-stone-500">Feedback, bug reports, and new utility ideas</p>
              </div>
            </li>
            <li className="flex gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700">
                <FileText className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-stone-900">Legal & Privacy</p>
                <a className="mt-0.5 block break-all text-sm font-medium text-blue-700 hover:underline" href={`mailto:${legal}`}>
                  {legal}
                </a>
                <p className="mt-1 text-xs text-stone-500">Privacy inquiries, terms, and formal notices</p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
