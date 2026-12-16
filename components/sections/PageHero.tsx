"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import type { StudioImage } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  image?: StudioImage;
  imagePosition?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
};

/** Interior page header: breadcrumb, editorial title and an arched photograph. */
export function PageHero({ label, title, lead, image, imagePosition, crumbs = [], children }: Props) {
  return (
    <section className="grain relative overflow-hidden bg-ink-950 pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className={`shell grid items-end gap-12 ${image ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
        <div>
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[0.64rem] tracking-[0.2em] text-ash-300 uppercase">
              <li>
                <Link href="/" className="hover:text-bone-50">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3" aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-bone-50">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-bronze-300">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>

          <motion.p
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="label mt-10 text-bronze-300"
          >
            {label}
          </motion.p>
          <h1 className="display-xl mt-6 overflow-hidden pb-[0.08em] text-bone-50">
            <motion.span
              className="block"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease }}
            >
              {title}
            </motion.span>
          </h1>
          {lead && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease }}
              className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-200/75"
            >
              {lead}
            </motion.div>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease }}
              className="mt-10"
            >
              {children}
            </motion.div>
          )}
        </div>

        {image && (
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.3, delay: 0.2, ease }}
            className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[999px_999px_1.25rem_1.25rem] bg-ink-800 lg:mx-0 lg:ml-auto"
          >
            <motion.div initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.8, delay: 0.2, ease }} className="absolute inset-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 80vw"
                style={imagePosition ? { objectPosition: imagePosition } : undefined}
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
