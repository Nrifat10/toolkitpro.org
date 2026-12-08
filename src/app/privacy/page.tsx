import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Privacy Policy`,
  description: `How ${SITE_NAME} (${SITE_DOMAIN}) handles cookies, analytics, and local client-side processing.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-10">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950">Privacy Policy</h1>
        <p className="mt-2 text-xs font-medium text-stone-500">Last updated: December 8, 2026</p>

        <div className="mt-8 space-y-6 text-[15px] leading-7 text-stone-700">
          <p>
            At <strong>{SITE_NAME}</strong> ({" "}
            <a href={SITE_URL} className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2">
              {SITE_URL}
            </a>
            ), protecting your privacy is foundational to how we build tools.
          </p>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Local Browser Processing</h2>
            <p className="mt-2">
              Our PDF, image, developer, text, calculator, converter, and business utilities execute directly inside your web browser. Files and text you open in these tools are not uploaded to or stored on {SITE_NAME} servers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Browser Storage &amp; Cookies</h2>
            <p className="mt-2">
              We use minimal local browser storage (<code>localStorage</code>) to remember your cookie choice, saved favorite tools, and recently used tools on your device. You can clear this anytime via your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Analytics &amp; Advertising Partners</h2>
            <p className="mt-2">
              We may use privacy-conscious analytics (such as Google Analytics) and third-party advertising partners (such as Google AdSense) to measure aggregate traffic and keep {SITE_NAME} free. Third-party vendors, including Google, may use cookies to serve ads based on prior visits. You can review or opt out of personalized advertising at{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 break-all"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://policies.google.com/technologies/ads
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Children&apos;s Information</h2>
            <p className="mt-2">
              {SITE_NAME} does not knowingly collect Personal Identifiable Information from children under 13.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">Contact</h2>
            <p className="mt-2">
              Questions about this policy? Email{" "}
              <a className="font-semibold text-blue-700 hover:underline" href={`mailto:privacy@${SITE_DOMAIN}`}>
                privacy@{SITE_DOMAIN}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}