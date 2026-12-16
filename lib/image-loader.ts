"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Every studio photo in /public/images is stored twice: a large copy (max 1600px) and a
 * 720px copy in a sibling `sm/` folder. Small requested widths get the light file,
 * everything else gets the large one, so next/image still produces a useful srcset
 * without the built-in optimizer (sharp builds are disabled in this project).
 */
export default function imageLoader({ src, width }: LoaderArgs) {
  if (src.startsWith("/images/") && width <= 750) {
    return src.replace(/\/([^/]+)$/, "/sm/$1");
  }
  return src;
}
