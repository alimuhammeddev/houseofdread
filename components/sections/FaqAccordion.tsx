"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";
import { ProposalNote } from "@/components/ui/ProposalNote";

const ease = [0.22, 1, 0.36, 1] as const;

/** Accessible accordion: buttons with aria-expanded controlling labelled regions. */
export function FaqAccordion({ items, defaultOpen = 0, tone = "dark" }: { items: Faq[]; defaultOpen?: number | null; tone?: "dark" | "light" }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  const dark = tone === "dark";

  return (
    <div className={`border-t ${dark ? "border-bone-100/12" : "border-ink-900/15"}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q-${i}`;
        const panelId = `${base}-a-${i}`;
        return (
          <div key={item.q} className={`border-b ${dark ? "border-bone-100/12" : "border-ink-900/15"}`}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-display text-xl font-medium transition-colors duration-300 sm:text-2xl ${
                    dark ? (isOpen ? "text-bronze-300" : "text-bone-50 group-hover:text-bronze-200") : isOpen ? "text-clay-500" : "text-ink-950"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,color,border-color] duration-500 ease-lux ${
                    isOpen
                      ? dark
                        ? "rotate-45 border-bronze-300 bg-bronze-300 text-ink-950"
                        : "rotate-45 border-ink-950 bg-ink-950 text-bone-50"
                      : dark
                        ? "border-bone-100/20 text-bone-100"
                        : "border-ink-900/20 text-ink-900"
                  }`}
                  aria-hidden
                >
                  <Plus className="size-4" strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden"
                >
                  <div className={`max-w-3xl space-y-4 pb-8 leading-relaxed ${dark ? "text-bone-200/75" : "text-ink-700/85"}`}>
                    {item.a.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {item.review && <ProposalNote tone={tone}>{item.review}</ProposalNote>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
