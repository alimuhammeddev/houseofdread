import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "",
  "/piercing",
  "/piercing/prices",
  "/dreadlocks",
  "/dreadlocks/prices",
  "/gallery",
  "/gallery/dreadlocks",
  "/gallery/body-piercing",
  "/gallery/small-tattoos",
  "/about",
  "/faqs",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/privacy" ? 0.2 : 0.8,
  }));
}
