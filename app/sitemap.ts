import type { MetadataRoute } from "next";
import { locales, localeLabels } from "@/lib/i18n/config";
import { site } from "@/lib/site";

const paths = ["", "/services", "/gallery", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/privacy" ? 0.2 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [localeLabels[l].htmlLang, `${site.url}/${l}${path}`]),
        ),
      },
    })),
  );
}
