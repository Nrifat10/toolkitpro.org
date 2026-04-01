// app/layout.tsx
import Script from "next/script"; // <-- এটা নতুন অ্যাড হলো
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SITE_DOMAIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

// Next.js Google Fonts: Self-hosted and optimized for zero layout shift
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap', 
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Free Online Tools for PDF, SEO & Business`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  openGraph: {
    title: `${SITE_NAME} — Free Online Tools`,
    description: SITE_TAGLINE,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_TAGLINE,
  },
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
  verification: {
    /* google: "paste-your-search-console-code", */
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* --- SEO & Performance: Pre-resolve DNS for faster initial load --- */}
        <link rel="dns-prefetch" href={SITE_URL} />
        <meta name="publisher" content={SITE_DOMAIN} />
      </head>
      <body className={`${inter.variable} min-h-screen bg-white font-sans text-slate-900 antialiased`}>
        
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <CookieConsent />

        {/* --- PERFORMANCE FIX: Google Analytics Lazy Load --- */}
        {/* strategy="lazyOnload" ensures it only runs AFTER the site is fully interactive */}
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=G-ZW6DTYEDXG`}
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZW6DTYEDXG', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

      </body>
    </html>
  );
}