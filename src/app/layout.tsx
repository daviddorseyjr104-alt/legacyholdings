import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter_Tight } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { founder, site } from "@/content/site";
import "./globals.css";

// next/font downloads these at build time and self-hosts them: no runtime
// requests to Google, no layout shift.
const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans-face", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-face",
  display: "swap",
});
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-face", display: "swap" });

const title = "Legacy Holdings | Built for Generations";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Legacy Holdings" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "permanent ownership",
    "operating partnership",
    "business succession",
    "family business",
    "HVAC",
    "industrial services",
    "long-term ownership",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080A0B",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  slogan: "Built for generations",
  email: site.contactEmail,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.regionCode,
    addressCountry: site.location.country,
  },
  areaServed: { "@type": "Country", name: "United States" },
  sameAs: [site.linkedin],
  founder: { "@type": "Person", name: founder.name, jobTitle: founder.role, sameAs: [founder.linkedin] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-obsidian text-ivory antialiased">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-24 bg-ivory px-4 py-3 text-sm text-obsidian transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <div className="grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
