"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import type { GalleryCategory } from "@/lib/images";

export type GalleryEntry = {
  key: string;
  src: string;
  caption: string;
  category: GalleryCategory;
  ratio: number;
};

type Labels = {
  filterLabel: string;
  filters: Record<"all" | GalleryCategory, string>;
  open: string;
  lightbox: { label: string; close: string; next: string; prev: string; of: string };
};

type Props = {
  items: GalleryEntry[];
  labels: Labels;
  filters?: boolean;
  columns?: "preview" | "full";
};

const ease = [0.22, 1, 0.36, 1] as const;
const filterKeys = ["all", "nails", "jewellery", "care"] as const;

export function GalleryGrid({ items, labels, filters = false, columns = "full" }: Props) {
  const [filter, setFilter] = useState<(typeof filterKeys)[number]>("all");
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);

  const openAt = (i: number, el: HTMLElement) => {
    triggerRef.current = el;
    setIndex(i);
  };

  const close = useCallback(() => {
    setIndex(null);
    // Return focus to the thumbnail that opened the viewer.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <div>
      {filters && (
        <div role="group" aria-label={labels.filterLabel} className="mb-12 flex flex-wrap justify-center gap-2">
          {filterKeys.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(key)}
                className={`relative rounded-full px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 ${
                  active ? "text-ivory" : "text-plum-700 hover:text-plum-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-filter"
                    className="absolute inset-0 rounded-full bg-plum-900"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{labels.filters[key]}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.ul
        key={filter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`gap-4 sm:gap-5 ${columns === "preview" ? "columns-2 md:columns-3 lg:columns-4" : "columns-2 lg:columns-3 xl:columns-4"}`}
      >
        {visible.map((item, i) => (
          <motion.li
            key={item.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease }}
            className="mb-4 break-inside-avoid sm:mb-5"
          >
            <button
              type="button"
              onClick={(e) => openAt(i, e.currentTarget)}
              aria-label={`${labels.open}: ${item.caption}`}
              className={`group relative block w-full overflow-hidden bg-lavender-100 ${
                i % 5 === 0 ? "rounded-t-full" : i % 5 === 3 ? "rounded-[2.5rem]" : "rounded-2xl"
              }`}
              style={{ aspectRatio: item.ratio }}
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-1400 ease-lux group-hover:scale-[1.06]"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-plum-900/70 via-plum-900/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden
                className="absolute inset-x-4 bottom-4 flex translate-y-3 items-end justify-between gap-3 text-left opacity-0 transition-all duration-700 ease-lux group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                <span className="font-serif text-lg leading-tight text-ivory italic">{item.caption}</span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ivory text-plum-900">
                  <Plus className="size-4" strokeWidth={1.6} />
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {index !== null && visible[index] && (
          <Lightbox items={visible} index={index} setIndex={setIndex} onClose={close} labels={labels.lightbox} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Lightbox({
  items,
  index,
  setIndex,
  onClose,
  labels,
}: {
  items: GalleryEntry[];
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
  labels: Labels["lightbox"];
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState(0);
  const item = items[index];

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((index + step + items.length) % items.length);
    },
    [index, items.length, setIndex],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        // Keep focus inside the dialog.
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button")).filter(
          (el) => el.offsetParent !== null,
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const navButton =
    "flex size-12 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-plum-900";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-60 flex flex-col bg-plum-950/95"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between px-5 py-5 text-ivory sm:px-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-lavender-200 uppercase" aria-live="polite">
          {index + 1} {labels.of} {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close} className={navButton}>
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-24" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.figure
            key={item.key}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.5, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className="flex max-h-full w-full cursor-grab flex-col items-center active:cursor-grabbing"
          >
            <div
              className="relative max-h-[72vh] w-full overflow-hidden rounded-2xl bg-plum-900"
              style={{ aspectRatio: item.ratio, maxWidth: `min(100%, calc(72vh * ${item.ratio}))` }}
            >
              <Image src={item.src} alt={item.caption} fill sizes="90vw" quality={85} className="pointer-events-none object-cover" />
            </div>
            <figcaption className="mt-5 text-center font-serif text-xl text-ivory italic">{item.caption}</figcaption>
          </motion.figure>
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className={`${navButton} absolute left-4 top-1/2 hidden -translate-y-1/2 sm:flex`}>
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={labels.next} className={`${navButton} absolute right-4 top-1/2 hidden -translate-y-1/2 sm:flex`}>
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex justify-center gap-4 pb-6 sm:hidden">
        <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className={navButton}>
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={labels.next} className={navButton}>
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>
    </motion.div>
  );
}
