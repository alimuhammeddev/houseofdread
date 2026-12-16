"use client";

import Image from "next/image";
import Link from "next/link";
import { studio } from "@/lib/images";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { bookHref, nav, site } from "@/lib/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  // "Small Tattoos" lives under /gallery, so don't also highlight "Gallery" there.
  const active = (href: string) =>
    href === "/gallery" ? isActive(pathname, href) && !pathname.startsWith("/gallery/small-tattoos") : isActive(pathname, href);

  return (
    <header
      /* No backdrop-filter while the menu is open: it would become the containing block for the fixed menu. */
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ease-lux ${
        open
          ? "border-b border-bone-100/8 bg-ink-950"
          : scrolled
            ? "border-b border-bone-100/8 bg-ink-950/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="shell flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={close}
          className="group relative z-10 flex shrink-0 items-center gap-3 text-bone-50"
          aria-label={`${site.name} — home`}
        >
          <Image
            src={studio.emblem.src}
            alt=""
            width={48}
            height={48}
            unoptimized
            priority
            className="size-11 rounded-full transition-transform duration-700 ease-lux group-hover:rotate-[-8deg] sm:size-12"
          />
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => {
            const on = active(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={on ? "page" : undefined}
                  className={`group relative block px-3 py-2 text-[0.82rem] font-medium tracking-wide transition-colors duration-300 ${
                    on ? "text-bone-50" : "text-bone-200/70 hover:text-bone-50"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-bronze-300 transition-transform duration-500 ease-lux ${
                      on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="relative z-10 flex items-center gap-3">
          <Link
            href={bookHref}
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full border border-bronze-300/60 px-5 py-2.5 font-mono text-[0.68rem] tracking-[0.18em] text-bone-50 uppercase sm:inline-flex"
          >
            <span aria-hidden className="absolute inset-0 translate-x-[-101%] rounded-full bg-bronze-300 transition-transform duration-500 ease-lux group-hover:translate-x-0" />
            <span className="relative transition-colors duration-500 group-hover:text-ink-950">Book an Appointment</span>
            <ArrowUpRight aria-hidden strokeWidth={1.6} className="relative size-3.5 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-ink-950" />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-full border border-bone-100/20 text-bone-50 xl:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ease-lux ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-px bg-current transition-[width,opacity] duration-300 ${open ? "w-0 opacity-0" : "w-3.5 opacity-100"}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ease-lux ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="grain fixed inset-0 top-0 -z-10 flex flex-col overflow-y-auto bg-ink-950 pt-24 pb-10 xl:hidden"
          >
            <ul className="shell flex flex-col">
              {nav.map((item, i) => {
                const on = active(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.05, ease }}
                    className="border-b border-bone-100/8"
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={on ? "page" : undefined}
                      className="group flex items-baseline gap-5 py-3.5"
                    >
                      <span className="w-6 font-mono text-[0.65rem] text-bronze-300/70">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`font-display text-[clamp(1.9rem,7vw,2.75rem)] leading-none font-semibold transition-[color,transform] duration-500 ease-lux group-hover:translate-x-2 ${
                          on ? "text-bronze-300 italic" : "text-bone-50"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="shell mt-10 flex flex-col gap-6"
            >
              <Link
                href={bookHref}
                onClick={close}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-bronze-300 px-7 py-4 font-mono text-[0.72rem] tracking-[0.18em] text-ink-950 uppercase sm:w-auto sm:self-start"
              >
                Book an Appointment <ArrowUpRight className="size-4" strokeWidth={1.6} aria-hidden />
              </Link>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-bone-200/70">
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-bone-50">
                  <Phone className="size-4" strokeWidth={1.6} aria-hidden /> {site.phoneDisplay}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-bone-50">
                  <WhatsAppIcon className="size-5" />
                </a>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-bone-50">
                  <InstagramIcon className="size-5" />
                </a>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-bone-50">
                  <FacebookIcon className="size-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
