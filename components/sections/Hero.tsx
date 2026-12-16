"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Languages, MapPin, Sparkle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/lib/images";
import { href, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type Props = { locale: Locale; t: Dictionary["hero"] };

const ease = [0.22, 1, 0.36, 1] as const;

/** Masks each word and slides it up into place. Real spaces sit between words so lines wrap naturally. */
function Words({
  text,
  className = "",
  start = 0,
  trailingSpace = false,
}: {
  text: string;
  className?: string;
  start?: number;
  trailingSpace?: boolean;
}) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pr-[0.06em] pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${className}`}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.15 + (start + i) * 0.07, ease }}
            >
              {word}
            </motion.span>
          </span>
          {(i < words.length - 1 || trailingSpace) && " "}
        </span>
      ))}
    </>
  );
}

export function Hero({ locale, t }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const accentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  const beforeCount = t.title.before.split(" ").filter(Boolean).length;
  const emphasisCount = t.title.emphasis.split(" ").length;
  // Circular label text, repeated to wrap the full ring.
  const ring = `${t.label} ✦ `;

  return (
    <section ref={ref} aria-labelledby="hero-title" className="grain relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">

      <div className="container-lux grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:pr-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.34em] text-lavender-600 uppercase"
          >
            <Sparkle className="size-3.5 fill-current" strokeWidth={1} aria-hidden />
            {t.label}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(3.1rem,8.2vw,7.6rem)] leading-[0.94] tracking-[-0.02em] text-plum-900"
          >
            <Words text={t.title.before} trailingSpace={t.title.before.endsWith(" ")} />
            <Words text={t.title.emphasis} start={beforeCount} className="italic text-lavender-600" />
            <motion.span
              className="-ml-[0.1em] inline-block text-lavender-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 + (beforeCount + emphasisCount) * 0.07 }}
            >
              {t.title.after}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-8 max-w-lg text-lg leading-relaxed text-plum-600 sm:text-xl"
          >
            {t.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <ButtonLink href={href(locale, "/contact#enquire")}>{t.ctaPrimary}</ButtonLink>
            <ButtonLink href="#services" variant="outline">
              {t.ctaSecondary}
            </ButtonLink>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-plum-900/10 pt-6 text-sm text-plum-700"
          >
            <li className="flex items-center gap-2.5">
              <Languages className="size-4 text-lavender-500" strokeWidth={1.5} aria-hidden />
              {t.badgeLanguage}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 text-lavender-500" strokeWidth={1.5} aria-hidden />
              {t.badgeLocation}
            </li>
          </motion.ul>
        </div>

        {/* Image composition */}
        <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease }}
            className="absolute -top-5 -right-5 bottom-10 left-8 rounded-t-full border border-lavender-300/80"
          />
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.5, delay: 0.2, ease }}
            className="relative aspect-[4/5.2] overflow-hidden rounded-t-full"
          >
            <motion.div style={{ y: imageY }} className="absolute -inset-y-16 inset-x-0">
              <Photo
                src={photos.lavenderGlitter}
                alt={t.imageAlt}
                priority
                quality={80}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 32rem, 90vw"
                className="h-full w-full"
                imgClassName="scale-105"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/25 via-transparent to-transparent" />
          </motion.div>

          {/* Secondary image */}
          <motion.div
            style={{ y: accentY }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.9, ease }}
            className="absolute -bottom-6 -left-4 w-[38%] sm:-left-10"
          >
            <div className="aspect-square overflow-hidden rounded-full border-[6px] border-ivory">
              <Photo src={photos.pinkAlmond} alt={t.secondaryImageAlt} sizes="14rem" className="h-full w-full" />
            </div>
          </motion.div>

          {/* Rotating circular label */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.1, ease }}
            className="absolute top-8 -right-3 size-32 sm:-right-8 sm:size-36"
          >
            <div className="relative size-full rounded-full border border-lavender-200 bg-ivory">
              <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow">
                <defs>
                  <path id="hero-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text className="fill-plum-800 font-sans text-[6.2px] font-semibold tracking-[0.22em] uppercase">
                  <textPath href="#hero-ring" textLength="285">
                    {ring}
                  </textPath>
                </text>
              </svg>
              <Sparkle className="absolute top-1/2 left-1/2 size-6 -translate-1/2 fill-lavender-400 text-lavender-400" strokeWidth={1} />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="container-lux mt-16 hidden items-center gap-4 text-[0.65rem] font-semibold tracking-[0.3em] text-plum-500 uppercase lg:flex"
      >
        <span className="relative block h-10 w-px overflow-hidden bg-plum-900/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-lavender-500" />
        </span>
        {t.scroll}
      </motion.div>
    </section>
  );
}
