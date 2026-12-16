"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { LOCALE_COOKIE, localeLabels, locales, switchLocalePath, type Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
  label: string;
  tone?: "dark" | "light";
  /** Distinguishes layoutIds when more than one switcher is on screen. */
  id: string;
  onSwitch?: () => void;
  className?: string;
};

function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ locale, label, tone = "dark", id, onSwitch, className = "" }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const light = tone === "light";

  return (
    <nav aria-label={label} className={className}>
      <ul
        className={`relative inline-flex items-center rounded-full border p-1 text-[0.68rem] font-semibold tracking-[0.18em] ${
          light ? "border-ivory/25" : "border-plum-900/15"
        }`}
      >
        {locales.map((l) => {
          const active = l === locale;
          return (
            <li key={l} className="relative">
              {active && (
                <motion.span
                  layoutId={`lang-pill-${id}`}
                  className={`absolute inset-0 rounded-full ${light ? "bg-ivory" : "bg-plum-900"}`}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <Link
                href={switchLocalePath(pathname, l)}
                scroll={false}
                hrefLang={l}
                lang={l}
                aria-current={active ? "true" : undefined}
                aria-label={localeLabels[l].long}
                onClick={() => {
                  remember(l);
                  onSwitch?.();
                }}
                className={`relative z-10 block rounded-full px-3 py-1.5 transition-colors duration-300 ${
                  active
                    ? light
                      ? "text-plum-900"
                      : "text-ivory"
                    : light
                      ? "text-ivory/75 hover:text-ivory"
                      : "text-plum-700 hover:text-plum-900"
                }`}
              >
                {localeLabels[l].short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
