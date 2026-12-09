import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Privacy Policy`,
  description: `How ${SITE_NAME} (${SITE_DOMAIN}) handles client-side file processing, cookies, analytics, Google AdSense, and GDPR/CCPA privacy rights.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-subtle sm:p-10">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950">Privacy Policy</h1>
        <p className="mt-2 text-xs font-medium text-stone-500">Last updated: December 9, 2026</p>

        <div className="mt-8 space-y-6 text-[15px] leading-7 text-stone-700">
          <p>
            At <strong>{SITE_NAME}</strong> ({" "}
            <a href={SITE_URL} className="font-medium text-[#E5322D] underline decoration-red-200 underline-offset-2">
              {SITE_URL}
            </a>
            ), protecting your privacy is central to how we engineer our browser tools. This Privacy Policy explains what information is collected when you visit {SITE_DOMAIN} and how it is used.
          </p>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">1. Client-Side File &amp; Data Processing</h2>
            <p className="mt-2">
              Our PDF, image, SEO, developer, text, calculator, converter, and business document tools run directly inside your web browser using local JavaScript, HTML5 Canvas, and Web Crypto APIs. Files and text you open in these utilities are <strong>not uploaded to, viewed by, or stored on {SITE_NAME} servers</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">2. Cookies &amp; Local Browser Storage</h2>
            <p className="mt-2">
              We use lightweight browser storage (<code>localStorage</code>) on your device to remember your cookie consent choice, saved favorite tools, and recently used tools. You may clear cookies and site data at any time through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">3. Google AdSense &amp; Third-Party Advertising Cookies</h2>
            <p className="mt-2">
              To keep all 126+ utilities free, {SITE_NAME} may display advertisements served by third-party vendors, including <strong>Google AdSense</strong>. Google and its partners use cookies (including the DoubleClick cookie) to serve ads based on your prior visits to this website or other websites on the internet.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
              <li>
                You can opt out of personalized advertising by visiting{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#E5322D] underline"
                >
                  Google Ads Settings
                </a>{" "}
                or{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#E5322D] underline"
                >
                  Google Ad Technologies Policy
                </a>
                .
              </li>
              <li>
                You may also opt out of some third-party vendors&apos; uses of cookies for personalized advertising at{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#E5322D] underline"
                >
                  www.aboutads.info/choices
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">4. Analytics &amp; Log Files</h2>
            <p className="mt-2">
              We use Google Analytics and standard web hosting log files (such as anonymized IP address, browser type, referring page, and timestamps) to monitor uptime, measure aggregate page performance, and improve tool reliability. This data is not linked to personally identifiable information.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">5. GDPR &amp; CCPA Privacy Rights</h2>
            <p className="mt-2">
              Depending on your jurisdiction (including the EEA, UK, and California), you have the right to request access to, correction of, or deletion of personal data collected about you, and to opt out of non-essential cookies or personalized advertising using our consent banner or your browser controls.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">6. Children&apos;s Privacy</h2>
            <p className="mt-2">
              {SITE_NAME} does not knowingly collect Personal Identifiable Information from children under 13. If you believe a child has submitted personal data, please contact us immediately for prompt removal.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-stone-950">7. Contact Us</h2>
            <p className="mt-2">
              For privacy inquiries, email{" "}
              <a className="font-semibold text-[#E5322D] hover:underline" href={`mailto:privacy@${SITE_DOMAIN}`}>
                privacy@{SITE_DOMAIN}
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="font-semibold text-[#E5322D] hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}