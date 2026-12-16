import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { businessJsonLd, pageMetadata } from "@/lib/seo";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/JsonLd";

const display = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#3b302b",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "House of Needles / House of Dreads — Body Piercing, Small Tattoos & Dreadlocks in Peterborough",
    template: `%s | ${site.shortName}`,
  },
  applicationName: site.name,
  formatDetection: { telephone: false },
  ...pageMetadata({
    path: "/",
    description:
      "Professional body piercing, microdermal implants, small tattoos and expert dreadlocks in Peterborough. CPD-certified piercer, licensed studio, sterile single-use needles and titanium jewellery.",
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior="smooth": Next.js turns smooth scrolling off during route changes, so a
    // new page opens at its hero instead of gliding up from the old scroll position.
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-bronze-300 focus:px-5 focus:py-3 focus:text-sm focus:text-ink-950"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop label="Back to top" />
        </MotionProvider>
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
