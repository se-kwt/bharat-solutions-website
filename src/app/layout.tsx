import type { Metadata, Viewport } from "next";
import { DM_Mono, Figtree, Source_Serif_4 } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";
import { company, seo, siteUrl } from "@/data/site";
import { withBase } from "@/lib/base-path";
import "./globals.css";

// Visually matched, freely licensed substitutes for the reference site's licensed fonts.
const display = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  axes: ["opsz"],
  display: "swap",
});
const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});
const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

// metadataBase is the bare origin: Next.js adds the base path to file-based images itself,
// so a base path here too would double it. Page URLs get the base path via withBase().
const siteOrigin = new URL(siteUrl).origin;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: seo.title, template: `%s | ${company.name}` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: company.name,
  alternates: { canonical: withBase("/") },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: withBase("/"),
    siteName: company.name,
    title: seo.title,
    description: seo.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.ogDescription,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141417" },
  ],
};

// Runs before paint: applies the saved or system theme and flags JS for scroll reveals.
const themeScript = `(function(){var r=document.documentElement;r.classList.add('js');setTimeout(function(){document.querySelectorAll('[data-enter-initial]:not([data-enter])').forEach(function(e){e.setAttribute('data-enter','in')})},2500);try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)r.classList.add('dark');r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo.svg`,
  email: company.email,
  telephone: company.phone.replace(/\s/g, ""),
  slogan: company.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tirupati",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  areaServed: "IN",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body id="top">
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
