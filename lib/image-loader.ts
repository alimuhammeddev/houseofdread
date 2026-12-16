"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Serves Unsplash images through Unsplash's own CDN resizing, so next/image gets
 * responsive srcsets without the built-in optimizer (sharp builds are disabled here).
 * Any other source (e.g. future local clinic photos in /public) is returned with a width hint.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    return url.toString();
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
