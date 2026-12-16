"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";

/** Floating back-to-top button with a hairline ring that traces scroll progress. */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={toTop}
          aria-label={label}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-5 bottom-5 z-40 flex size-13 items-center justify-center rounded-full border border-bone-100/15 bg-ink-950/90 text-bone-50 backdrop-blur-sm sm:right-8 sm:bottom-8"
        >
          <svg viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90" aria-hidden>
            <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
            <motion.circle
              cx="26"
              cy="26"
              r="24"
              fill="none"
              stroke="var(--color-bronze-300)"
              strokeWidth="1.5"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp
            className="size-4 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5"
            strokeWidth={1.6}
            aria-hidden
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
