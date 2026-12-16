import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "../globals.css";
import { localeLabels, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { beautySalonJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/JsonLd";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#fbf8f4",
};

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.siteTitle, template: `%s | ${site.name}` },
    applicationName: site.name,
    formatDetection: { telephone: false },
    ...pageMetadata({ locale, description: dict.meta.siteDescription, keywords: dict.meta.keywords }),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, dict } = await getDictionary();

  return (
    <html lang={localeLabels[locale].htmlLang} className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 focus:rounded-full focus:bg-plum-900 focus:px-5 focus:py-3 focus:text-sm focus:text-ivory"
        >
          {dict.nav.skip}
        </a>
        <MotionProvider>
          <Navbar locale={locale} labels={dict.nav} />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop label={dict.footer.backToTop} />
        </MotionProvider>
        <JsonLd data={beautySalonJsonLd(locale, dict.meta.siteDescription)} />
      </body>
    </html>
  );
}
