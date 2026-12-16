"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryCategory, GalleryImage } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

const filterLabels: Record<"all" | GalleryCategory, string> = {
  all: "All Work",
  dreadlocks: "Dreadlocks",
  piercing: "Body Piercing",
  tattoos: "Small Tattoos",
};

const categoryLabel: Record<GalleryCategory, string> = {
  dreadlocks: "House of Dreads · Dreadlocks",
  piercing: "House of Needles · Body Piercing",
  tattoos: "House of Needles · Small Tattoos",
};

type Props = {
  images: GalleryImage[];
  /** Show the category filter tabs. */
  filters?: boolean;
  /** Cap the number shown per filter (home page teaser). */
  limit?: number;
  /** Column count at large widths. */
  columns?: 3 | 4;
  /** Background the gallery sits on: changes filter and placeholder colours only. */
  tone?: "dark" | "light";
};

/**
 * Masonry portfolio: every photo at its natural aspect ratio, filterable by category,
 * opening into an accessible lightbox with keyboard, button and swipe navigation.
 */
export function Gallery({ images, filters = true, limit, columns = 4, tone = "dark" }: Props) {
  const light = tone === "light";
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const available = useMemo(() => {
    const cats = new Set(images.map((i) => i.category));
    return (["all", "dreadlocks", "piercing", "tattoos"] as const).filter((k) => k === "all" || cats.has(k));
  }, [images]);

  const visible = useMemo(() => {
    const list = filter === "all" ? images : images.filter((i) => i.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [images, filter, limit]);

  const cols = columns === 4 ? "lg:columns-3 xl:columns-4" : "lg:columns-3";

  return (
    <div>
      {filters && available.length > 2 && (
        <div role="group" aria-label="Filter portfolio" className="mb-10 flex flex-wrap gap-2">
          {available.map((key) => {
            const on = filter === key;
            const count = key === "all" ? images.length : images.filter((i) => i.category === key).length;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(key)}
                className={`relative rounded-full px-5 py-2.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-300 ${
                  on ? (light ? "text-bone-50" : "text-ink-950") : light ? "text-ink-700 hover:text-ink-950" : "text-bone-200/70 hover:text-bone-50"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="gallery-filter"
                    className={`absolute inset-0 rounded-full ${light ? "bg-ink-950" : "bg-bronze-300"}`}
                    transition={{ duration: 0.5, ease }}
                  />
                )}
                {!on && <span aria-hidden className={`absolute inset-0 rounded-full border ${light ? "border-ink-950/20" : "border-bone-100/15"}`} />}
                <span className="relative">
                  {filterLabels[key]} <span className="opacity-60">({count})</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.ul
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className={`columns-2 gap-3 sm:gap-4 ${cols} [column-fill:balance]`}
        >
          {visible.map((img, i) => (
            <motion.li
              key={img.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.06, ease }}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className={`group relative block w-full overflow-hidden rounded-xl text-left ${light ? "bg-bone-300" : "bg-ink-800"}`}
                aria-label={`Open photo: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 46vw"
                  className="h-auto w-full transition-[transform,filter] duration-[1.2s] ease-lux group-hover:scale-[1.04] group-hover:brightness-[0.65]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 opacity-0 transition-[opacity,transform] duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="text-sm leading-snug text-bone-50">{img.alt}</span>
                  <Maximize2 className="size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>

      <Lightbox images={visible} index={openIndex} onChange={setOpenIndex} />
    </div>
  );
}

function Lightbox({
  images,
  index,
  onChange,
}: {
  images: GalleryImage[];
  index: number | null;
  onChange: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [direction, setDirection] = useState(0);
  const open = index !== null;
  const count = images.length;

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      onChange((i) => (i === null ? null : (i + step + count) % count));
    },
    [count, onChange],
  );

  const close = useCallback(() => onChange(null), [onChange]);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      root.style.overflow = prev;
      returnFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // Keep focus inside the dialog.
        const dialog = document.getElementById("lightbox");
        const focusables = dialog?.querySelectorAll<HTMLElement>("button");
        if (!focusables?.length) return;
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
  }, [open, go, close]);

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink-950/97"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="font-mono text-[0.68rem] tracking-[0.22em] text-bone-200/70 uppercase">
              {String(index! + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              <span className="ml-4 hidden text-bronze-300 sm:inline">{categoryLabel[img.category]}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="flex size-11 items-center justify-center rounded-full border border-bone-100/20 text-bone-50 transition-colors hover:bg-bone-50 hover:text-ink-950"
            >
              <X className="size-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={img.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.45, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="relative h-full w-full cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="100vw"
                  draggable={false}
                  className="object-contain select-none"
                />
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone-100/20 text-bone-50 transition-colors hover:bg-bone-50 hover:text-ink-950 sm:flex"
                >
                  <ChevronLeft className="size-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone-100/20 text-bone-50 transition-colors hover:bg-bone-50 hover:text-ink-950 sm:flex"
                >
                  <ChevronRight className="size-5" strokeWidth={1.6} />
                </button>
              </>
            )}
          </div>

          <p className="px-5 py-5 text-center text-sm text-bone-200/80 sm:px-8" onClick={(e) => e.stopPropagation()}>
            {img.alt}
            <span className="mt-1 block text-xs text-ash-400 sm:hidden">Swipe to browse</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Link row to the three dedicated portfolio pages. */
export function PortfolioLinks({ current }: { current?: string }) {
  const links = [
    { href: "/gallery", label: "All Work" },
    { href: "/gallery/dreadlocks", label: "Dreadlocks" },
    { href: "/gallery/body-piercing", label: "Body Piercing" },
    { href: "/gallery/small-tattoos", label: "Small Tattoos" },
  ];
  return (
    <nav aria-label="Portfolio sections" className="flex flex-wrap gap-2">
      {links.map((l) => {
        const on = l.href === current;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={on ? "page" : undefined}
            className={`rounded-full px-5 py-2.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-300 ${
              on ? "bg-ink-950 text-bone-50" : "border border-ink-950/20 text-ink-700 hover:border-ink-950/50 hover:text-ink-950"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
