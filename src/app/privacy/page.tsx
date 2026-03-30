import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  title: `Privacy Policy - ${SITE_NAME}`,
  description: `How ${SITE_NAME} (${SITE_DOMAIN}) handles cookies, analytics, and your data with a privacy-first approach.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-sm text-slate-500 font-medium">Last updated: March 30, 2026</p>
      
      <div className="prose prose-slate mt-10 text-slate-700 max-w-none">
        <p>
          At <strong>{SITE_NAME}</strong>, accessible from{" "}
          <a href={SITE_URL} className="text-blue-600 underline font-medium hover:text-indigo-700 transition-colors">
            {SITE_URL}
          </a>
          , one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by {SITE_NAME} and how we use it.
        </p>

        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Log Files</h2>
        <p>
          {SITE_NAME} follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as part of their analytics. The information collected by log files includes IP addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
        </p>

        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Cookies and Web Beacons</h2>
        <p>
          Like any other website, {SITE_NAME} uses &apos;cookies&apos;. These cookies are used to store information including visitors&apos; preferences and the pages on the website that the visitor accessed or visited. The information is used to optimize the users&apos; experience by customizing our web page content based on visitors&apos; browser type and other relevant data.
        </p>

        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Google DoubleClick DART Cookie</h2>
        <p>
          Google is one of the third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL:
          <br />
          <a href="https://policies.google.com/technologies/ads" className="text-blue-600 underline text-sm break-all" target="_blank" rel="noopener noreferrer">
            https://policies.google.com/technologies/ads
          </a>
        </p>

        {/* --- Hydration Error Fix (div used instead of p for nesting ul) --- */}
        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Our Advertising Partners</h2>
        <div className="mt-4">
          <p>Some of the advertisers on our site may use cookies and web beacons. Our primary advertising partner is:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2 marker:text-blue-500">
            <li className="font-semibold text-slate-800 underline decoration-slate-200 decoration-2 underline-offset-4">Google AdSense</li>
          </ul>
        </div>

        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Data Security & Privacy</h2>
        <p>
          {SITE_NAME} is built to prioritize user security. Most of our tools process data directly in your browser using client-side technologies. This means your files and inputs are <strong>not uploaded to our servers</strong>, ensuring that your sensitive information remains private, secure, and under your control at all times.
        </p>

        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Children&apos;s Information</h2>
        <p>
          Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity. {SITE_NAME} does not knowingly collect any Personal Identifiable Information from children under the age of 13.
        </p>

        <h2 className="mt-10 text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Contact Us</h2>
        <p>
          If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at:{" "}
          <a className="text-blue-600 font-bold hover:underline transition-all" href={`mailto:privacy@${SITE_DOMAIN}`}>
            privacy@{SITE_DOMAIN}
          </a>
        </p>
      </div>
    </div>
  );
}