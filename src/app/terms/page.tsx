import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Terms of Use`,
  description: `Terms of use for ${SITE_NAME} (${SITE_DOMAIN}).`,
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-10">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950">Terms of Use</h1>
        <p className="mt-2 text-xs font-medium text-stone-500">Last updated: December 8, 2026</p>

        <div className="mt-8 space-y-6 text-[15px] leading-7 text-stone-700">
          <p>
            By accessing {SITE_NAME} at{" "}
            <a href={SITE_URL} className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2">
              {SITE_URL}
            </a>
            , you agree to these Terms of Use.
          </p>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Client-Side Data Processing</h2>
            <p className="mt-2">
              {SITE_NAME} processes files and text locally in your browser whenever possible. We do not view, store, or claim ownership over your inputs. You are responsible for ensuring you have the right to process any material you use in these tools.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">No Warranties</h2>
            <p className="mt-2">
              All utilities and calculators are provided &ldquo;as is&rdquo; for convenience. While we strive for accuracy, we do not guarantee error-free outputs or suitability for regulated legal, tax, financial, or medical decisions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Acceptable Use</h2>
            <p className="mt-2">
              Do not use {SITE_NAME} to violate applicable laws, distribute malware, or disrupt site availability.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Contact</h2>
            <p className="mt-2">
              For legal notices or questions, email{" "}
              <a className="font-semibold text-blue-700 hover:underline" href={`mailto:legal@${SITE_DOMAIN}`}>
                legal@{SITE_DOMAIN}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}