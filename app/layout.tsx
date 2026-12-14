import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Consent } from "@/components/Consent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { site } from "@/lib/content";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Lupi Racing · Rally, eco rally in tek",
    template: "%s · Lupi Racing",
  },
  description:
    "Lupi Racing je rally, eco rally in tekaška ekipa iz Ljubljane. Novice, galerija, pokrovitelji in kontakt.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lupi Racing",
    description: "Rally, eco rally in tek iz Ljubljane.",
    url: site.url,
    siteName: "Lupi Racing",
    type: "website",
    locale: "sl_SI",
    images: [{ url: "/img/portfolio/eco/2026/mahle/vinograd-jpg.1024.webp" }],
  },
};

const consentDefaults =
  "window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: "Lupi Racing",
  url: site.url,
  sport: "Motorsport",
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: "Ljubljana", addressCountry: "SI" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sl" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script dangerouslySetInnerHTML={{ __html: consentDefaults }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">
          Preskoči na vsebino
        </a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <Motion />
        <Consent gtm={site.gtm} />
        <Analytics />
      </body>
    </html>
  );
}
