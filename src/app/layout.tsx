import Script from 'next/script'
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SITE_DOMAIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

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
        
        {/* --- Google Analytics --- */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZW6DTYEDXG"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZW6DTYEDXG');
          `}
        </Script>

        {/* --- Ko-fi Floating Widget (Server Component Safe) --- */}
        <Script
          src="https://storage.ko-fi.com/cdn/scripts/overlay-widget.js"
          strategy="afterInteractive"
        />
        <Script id="kofi-widget-init" strategy="afterInteractive">
          {`
            var kofiTimer = setInterval(function() {
              if (typeof kofiWidgetOverlay !== 'undefined') {
                clearInterval(kofiTimer);
                kofiWidgetOverlay.draw('toolkitpro_org', {
                  'type': 'floating-chat',
                  'floating-chat.donateButton.text': 'TIP',
                  'floating-chat.donateButton.background-color': '#00b9fe',
                  'floating-chat.donateButton.text-color': '#fff'
                });
              }
            }, 500);
          `}
        </Script>

        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}