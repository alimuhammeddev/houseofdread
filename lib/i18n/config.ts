export const locales = ["en", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Cookie the language switcher writes so a bare "/" visit returns to the last language. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const localeLabels: Record<Locale, { short: string; long: string; htmlLang: string; og: string }> = {
  en: { short: "EN", long: "English", htmlLang: "en-GB", og: "en_GB" },
  pl: { short: "PL", long: "Polski", htmlLang: "pl", og: "pl_PL" },
};

/** Builds a locale-prefixed internal path, e.g. href("pl", "/services") -> "/pl/services". */
export function href(locale: Locale, path = "/") {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Replaces the locale segment of a pathname, keeping the rest of the route. */
export function switchLocalePath(pathname: string, target: Locale) {
  const parts = pathname.split("/");
  if (parts[1] && hasLocale(parts[1])) parts[1] = target;
  else parts.splice(1, 0, target);
  return parts.join("/") || `/${target}`;
}
