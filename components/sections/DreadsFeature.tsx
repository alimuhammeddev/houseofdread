"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { byId } from "@/lib/images";
import { dreadPrices } from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const services = ["Natural dreadlocks", "Synthetic dreadlocks", "Extensions", "Maintenance", "Repairs", "Restyling"];

/** The signature dreadlocks section: parallax photo columns in earthy tones with pricing. */
export function DreadsFeature() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const colA = useTransform(scrollYProgress, [0, 1], [60, -100]);
  const colB = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  const colC = useTransform(scrollYProgress, [0, 1], [100, -60]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-umber-900 py-24 sm:py-32">
      <div className="shell relative">
        <Reveal className="max-w-4xl">
          <p className="label text-bronze-300">House of Dreads</p>
          <h2 className="display-xl mt-6 text-bone-50">
            Your Hair. <span className="font-normal text-bronze-300 italic">Your Identity.</span> Your Journey.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          {/* Parallax mosaic */}
          <div className="grid h-[38rem] grid-cols-3 gap-3 overflow-hidden rounded-3xl sm:h-[46rem] sm:gap-4">
            <motion.div style={{ y: colA }} className="flex flex-col gap-3 sm:gap-4">
              <Photo image={byId("dreadlocks-15")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
              <Photo image={byId("dreadlocks-05")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
              <Photo image={byId("dreadlocks-11")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
            </motion.div>
            <motion.div style={{ y: colB }} className="-mt-40 flex flex-col gap-3 sm:gap-4">
              <Photo image={byId("dreadlocks-16")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" position="40% 50%" />
              <Photo image={byId("dreadlocks-21")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
              <Photo image={byId("dreadlocks-07")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
              <Photo image={byId("dreadlocks-03")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
            </motion.div>
            <motion.div style={{ y: colC }} className="flex flex-col gap-3 sm:gap-4">
              <Photo image={byId("dreadlocks-24")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
              <Photo image={byId("dreadlocks-13")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
              <Photo image={byId("dreadlocks-23")} sizes="(min-width: 1024px) 18vw, 31vw" className="aspect-[3/5] rounded-2xl" />
            </motion.div>
          </div>

          <div className="flex flex-col">
            <Reveal className="text-lg leading-relaxed text-bone-200/75">
              <p>
                Whether you&rsquo;re starting from scratch, adding length with extensions or reviving an existing set, every
                dreadlock is locked by hand, comb and crochet hook — smooth and tight at the end. Natural or synthetic hair,
                thick or thin, long or short: it&rsquo;s entirely up to you.
              </p>
            </Reveal>

            <Reveal as="div" delay={0.05}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {services.map((s) => (
                  <li key={s} className="rounded-full border border-bronze-300/30 px-4 py-2 text-sm text-bone-100/90">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 rounded-2xl border border-bone-100/10 bg-ink-950/40 p-6 sm:p-8">
              <h3 className="font-mono text-[0.68rem] tracking-[0.24em] text-bronze-300 uppercase">{dreadPrices.extensions.title}</h3>
              <dl className="mt-4 divide-y divide-bone-100/10">
                {dreadPrices.extensions.rows.map((r) => (
                  <div key={r.item} className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt>
                      <span className="font-display text-xl text-bone-50">{r.item}</span>
                      <span className="ml-2 text-sm text-ash-300">({r.detail.toLowerCase()})</span>
                    </dt>
                    <dd className="font-display text-xl whitespace-nowrap text-bronze-300">{r.price}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-6 font-mono text-[0.68rem] tracking-[0.24em] text-bronze-300 uppercase">{dreadPrices.maintenance.title}</h3>
              <div className="mt-3 flex items-baseline justify-between gap-4 py-2">
                <span className="font-display text-xl text-bone-50">{dreadPrices.maintenance.detail}</span>
                <span className="font-display text-xl text-bronze-300">
                  {dreadPrices.maintenance.price} <span className="text-sm text-ash-300">{dreadPrices.maintenance.unit}</span>
                </span>
              </div>
              <p className="mt-4 border-t border-bone-100/10 pt-4 text-sm leading-relaxed text-ash-300">{dreadPrices.note}</p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/dreadlocks/prices">View Dreadlock Prices</ButtonLink>
              <ButtonLink href="/gallery/dreadlocks" variant="outline-light">
                Dreadlocks Portfolio
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
