import dynamic from "next/dynamic";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SITE_DOMAIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

// Lazy load Google Analytics
const GoogleAnalytics = dynamic(
  () => import("@next/third-parties/google").then((mod) => mod.GoogleAnalytics),
  { ssr: false }
);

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
        <link rel="dns-prefetch" href={SITE_URL} />
        <meta name="publisher" content={SITE_DOMAIN} />
      </head>
      <body className={`${inter.variable} min-h-screen bg-white font-sans text-slate-900 antialiased`}>
        
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <CookieConsent />

        <Suspense fallback={null}>
          <GoogleAnalytics gaId="G-ZW6DTYEDXG" />
        </Suspense>
      </body>
    </html>
  );
}