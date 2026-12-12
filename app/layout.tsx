import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Script from "next/script";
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
      </head>
      <body>
        <Script id="gtm" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtm}');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">
          Preskoči na vsebino
        </a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
