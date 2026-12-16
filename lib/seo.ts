import type { Metadata } from "next";
import { locales, localeLabels, type Locale } from "./i18n/config";
import { photos } from "./images";
import { site } from "./site";

/** Per-page metadata with canonical + hreflang alternates for both language routes. */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  keywords,
}: {
  locale: Locale;
  path?: string;
  title?: string;
  description: string;
  keywords?: string[];
}): Metadata {
  const languages = Object.fromEntries(
    locales.map((l) => [localeLabels[l].htmlLang, `/${l}${path}`]),
  ) as Record<string, string>;
  languages["x-default"] = `/en${path}`;

  return {
    ...(title ? { title } : {}),
    description,
    keywords,
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: localeLabels[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeLabels[l].og),
      url: `/${locale}${path}`,
      title: title ? `${title} | ${site.name}` : undefined,
      description,
      images: [
        {
          url: `${photos.lavenderGlitter}?w=1200&h=630&fit=crop&q=80&auto=format`,
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * BeautySalon structured data. Only verified details are included:
 * no telephone, opening hours, prices or ratings until the clinic confirms them.
 */
export function beautySalonJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${site.url}/#business`,
    name: site.name,
    description,
    url: `${site.url}/${locale}`,
    email: site.email,
    image: `${photos.lavenderGlitter}?w=1200&q=80&auto=format`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: { "@type": "City", name: "Peterborough" },
    knowsLanguage: ["en", "pl"],
    sameAs: [site.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "pl" ? "Usługi" : "Services",
      itemListElement: [
        "Gel manicure",
        "Nail art",
        "Ombre nails",
        "Glitter nails",
        "New piercings",
        "Piercing jewellery changes",
        "Titanium piercing jewellery",
        "Express pedicure",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}
