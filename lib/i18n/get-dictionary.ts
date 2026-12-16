import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  pl: () => import("./dictionaries/pl").then((m) => m.default),
};

/** Resolves the current locale from the root `[lang]` segment. Server-only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !hasLocale(value)) notFound();
  return value;
}

export async function getDictionary() {
  const locale = await getLocale();
  const dict = await dictionaries[locale]();
  return { locale, dict };
}

export type { Dictionary };
