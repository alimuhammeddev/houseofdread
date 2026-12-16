"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { byId } from "@/lib/images";
import { bookHref } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;

const panels = [
  { image: byId("piercing-14"), label: "Piercing", offset: "lg:mt-24", speed: -60, position: "50% 40%" },
  { image: byId("dreadlocks-22"), label: "Dreadlocks", offset: "lg:mt-0", speed: -140, position: "50% 30%" },
  { image: byId("tattoos-05"), label: "Tattoos", offset: "lg:mt-40", speed: -30, position: "50% 45%" },
];

function Panel({ panel, index, progress }: { panel: (typeof panels)[number]; index: number; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [0, panel.speed]);
  return (
    <motion.figure style={{ y }} className={`group relative ${panel.offset}`}>
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.4, delay: 0.25 + index * 0.15, ease }}
        className="relative aspect-[3/5] overflow-hidden rounded-[999px_999px_1.25rem_1.25rem] bg-ink-800"
      >
        <motion.div
          initial={{ scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, delay: 0.25 + index * 0.15, ease }}
          className="absolute inset-0"
        >
          <Image
            src={panel.image.src}
            alt={panel.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 18vw, 33vw"
            style={{ objectPosition: panel.position }}
            className="object-cover transition-transform duration-[1.6s] ease-lux group-hover:scale-105"
          />
        </motion.div>
      </motion.div>
      <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.62rem] tracking-[0.24em] text-bone-200/60 uppercase">
        <span>0{index + 1}</span>
        <span>{panel.label}</span>
      </figcaption>
    </motion.figure>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-ink-950 pt-28 pb-16 lg:min-h-[100svh] lg:pt-32">
      {/* Bronze hairline grid accents */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[58%] hidden w-px bg-gradient-to-b from-transparent via-bone-100/8 to-transparent lg:block" />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div style={{ y: textY }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="label text-bronze-300"
          >
            Piercing · Tattoos · Dreadlocks
          </motion.p>

          <h1 className="display-xl mt-8 text-bone-50">
            {["Express Your", "Identity."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block font-normal text-bronze-300 italic"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.42, ease }}
              >
                Wear Your Art.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-bone-200/75"
          >
            Professional body piercing, bespoke tattoos and expert dreadlock services. A personalised experience where
            creativity meets craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <ButtonLink href={bookHref}>Book an Appointment</ButtonLink>
            <ButtonLink href="#services" variant="outline-light" icon={false}>
              Explore Our Services
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-12 flex max-w-md items-start gap-3 text-sm leading-relaxed text-ash-300"
          >
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
            CPD-certified piercer · Studio licensed by Peterborough City Council · Sterile single-use needles
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:pb-24">
          {panels.map((panel, i) => (
            <Panel key={panel.label} panel={panel} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
