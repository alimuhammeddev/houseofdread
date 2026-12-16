import type { Metadata } from "next";
import { site } from "./site";

export const coreKeywords = [
  "body piercing Peterborough",
  "professional piercer Peterborough",
  "dreadlocks Peterborough",
  "dreadlock extensions Peterborough",
  "small tattoos Peterborough",
  "microdermal piercing Peterborough",
  "titanium piercing jewellery Peterborough",
];

const ogImage = "/images/piercing/piercing-14.jpg";

/** Per-page metadata with a canonical URL and Open Graph data. */
export function pageMetadata({
  path,
  title,
  description,
  keywords = [],
  image = ogImage,
}: {
  path: string;
  title?: string;
  description: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    keywords: [...keywords, ...coreKeywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      url: path,
      title: title ? `${title} | ${site.shortName}` : site.name,
      description,
      images: [{ url: image, alt: site.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Structured data built only from verified details on the original site. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: ["House of Needles", "House of Dreads"],
    description:
      "Professional body piercing, microdermal implants, small tattoos and dreadlock services in Peterborough.",
    url: site.url,
    telephone: "+44 7565 844886",
    image: `${site.url}${ogImage}`,
    logo: `${site.url}/images/site/emblem.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.venue}, ${site.address.street}, ${site.address.floor}`,
      addressLocality: site.address.city,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: { "@type": "City", name: "Peterborough" },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.schema}`,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [site.instagram, site.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: [
        "Body piercing",
        "Microdermal implants",
        "Piercing jewellery changes",
        "Small tattoos",
        "Natural dreadlocks",
        "Synthetic dreadlocks",
        "Dreadlock extensions",
        "Dreadlock maintenance and repairs",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}
