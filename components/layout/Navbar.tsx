"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarHeart, MapPin } from "lucide-react";
import { href, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { Wordmark } from "@/components/ui/Wordmark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { FacebookIcon } from "@/components/ui/BrandIcons";
import { site } from "@/lib/site";

type Props = { locale: Locale; labels: Dictionary["nav"] };

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar({ locale, labels }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { label: labels.home, path: "/" },
    { label: labels.services, path: "/services" },
    { label: labels.gallery, path: "/gallery" },
    { label: labels.about, path: "/about" },
    { label: labels.contact, path: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const bookHref = href(locale, "/contact#enquire");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-lux ${
        open ? "border-transparent bg-ivory" : scrolled ? "border-plum-900/10 bg-ivory" : "border-transparent bg-transparent"
      }`}
    >
      <div
        className={`container-lux flex items-center justify-between gap-6 transition-[height] duration-500 ease-lux ${
          scrolled ? "h-17" : "h-20 lg:h-24"
        }`}
      >
        <Link href={href(locale)} onClick={close} aria-label={`Broadway Beauty Clinic — ${labels.home}`} className="relative z-10">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const target = href(locale, link.path);
              const active = pathname === target;
              return (
                <li key={link.path}>
                  <Link
                    href={target}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block px-4 py-2 text-[0.8rem] font-medium tracking-[0.08em] transition-colors duration-300 ${
                      active ? "text-plum-900" : "text-plum-700 hover:text-plum-900"
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-lavender-500"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : (
                      <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-plum-900/30 transition-transform duration-500 ease-lux group-hover:scale-x-100" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={labels.language} id="desktop" className="hidden sm:block" />
          <Link
            href={bookHref}
            className="group relative hidden overflow-hidden rounded-full bg-plum-900 px-5 py-3 text-[0.72rem] font-semibold tracking-[0.14em] text-ivory uppercase transition-transform duration-300 active:scale-[0.97] md:inline-flex"
          >
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-lavender-600 transition-transform duration-700 ease-lux group-hover:translate-x-0"
            />
            <span className="relative flex items-center gap-2">
              <CalendarHeart className="size-4" strokeWidth={1.6} aria-hidden />
              {labels.book}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            className="relative flex size-11 items-center justify-center rounded-full border border-plum-900/15 transition-colors hover:border-plum-900/40 lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-plum-900 transition-all duration-500 ease-lux ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px bg-plum-900 transition-all duration-500 ease-lux ${
                  open ? "top-1.5 w-5 -rotate-45" : "top-3 w-3.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="grain fixed inset-0 top-0 -z-10 flex h-dvh flex-col overflow-y-auto bg-ivory pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="container-lux relative flex-1">
              <ul className="space-y-1">
                {links.map((link, i) => {
                  const target = href(locale, link.path);
                  const active = pathname === target;
                  return (
                    <motion.li
                      key={link.path}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.18 + i * 0.06, ease }}
                    >
                      <Link
                        href={target}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 border-b border-plum-900/10 py-4"
                      >
                        <span className="w-6 text-[0.65rem] font-semibold tracking-[0.2em] text-lavender-500">
                          0{i + 1}
                        </span>
                        <span
                          className={`font-serif text-[2.4rem] leading-none transition-colors duration-300 ${
                            active ? "text-lavender-600 italic" : "text-plum-900 group-hover:text-lavender-600"
                          }`}
                        >
                          {link.label}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="mt-10 flex flex-col gap-6 pb-10"
              >
                <Link
                  href={bookHref}
                  onClick={close}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-900 px-6 py-4 text-[0.75rem] font-semibold tracking-[0.14em] text-ivory uppercase"
                >
                  <CalendarHeart className="size-4" strokeWidth={1.6} aria-hidden />
                  {labels.book}
                </Link>
                <div className="flex items-center justify-between">
                  <LanguageSwitcher locale={locale} label={labels.language} id="mobile" onSwitch={close} />
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex size-11 items-center justify-center rounded-full border border-plum-900/15 text-plum-900"
                  >
                    <FacebookIcon />
                  </a>
                </div>
                <p className="flex items-center gap-2 text-xs tracking-[0.12em] text-plum-600">
                  <MapPin className="size-3.5" strokeWidth={1.6} aria-hidden />
                  37 Broadway, Peterborough · {labels.menuTagline}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
