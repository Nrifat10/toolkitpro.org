import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Disclaimer`,
  description: `Important accuracy, financial, health, and software disclaimers for tools and calculators on ${SITE_NAME} (${SITE_DOMAIN}).`,
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-10">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950">
          Disclaimer
        </h1>
        <p className="mt-2 text-xs font-medium text-stone-500">Last updated: December 9, 2026</p>

        <div className="mt-8 space-y-6 text-[15px] leading-7 text-stone-700">
          <p>
            The utilities, calculators, converters, document generators, and guides published on{" "}
            <strong>{SITE_NAME}</strong> ({" "}
            <a href={SITE_URL} className="font-medium text-[#E5322D] underline decoration-red-200 underline-offset-2">
              {SITE_URL}
            </a>
            ) are provided in good faith for general informational and productivity purposes only.
          </p>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">No Financial, Tax, or Legal Advice</h2>
            <p className="mt-2">
              Outputs from loan, mortgage, compound interest, payroll tax, sales tax, margin, ROI, invoice, and other business tools are illustrative estimates. They do not constitute certified accounting, tax, investment, or legal advice. Always verify official filings and contracts with a licensed accountant, tax advisor, or attorney.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">No Medical or Health Advice</h2>
            <p className="mt-2">
              Health-related calculators—including the BMI Calculator, Daily Calorie (TDEE) Estimator, and Cycle Day Estimator—use standard general population formulas for educational reference only. They are not a substitute for professional medical diagnosis, treatment, or clinical guidance.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Accuracy &amp; Backups</h2>
            <p className="mt-2">
              While we test our client-side PDF, image, and data conversion engines carefully, browser limitations and malformed source files can occasionally affect formatting. Always retain original backup copies of important documents before modifying, compressing, or converting them.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Questions</h2>
            <p className="mt-2">
              If you spot an error in a formula or tool, please let us know via our{" "}
              <Link href="/contact" className="font-semibold text-[#E5322D] hover:underline">
                Contact page
              </Link>{" "}
              or email{" "}
              <a href={`mailto:legal@${SITE_DOMAIN}`} className="font-semibold text-[#E5322D] hover:underline">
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
