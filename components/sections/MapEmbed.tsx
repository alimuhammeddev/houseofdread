"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Google Maps embed that only loads once its box has its real size.
 *
 * Google's embed lays itself out for the size its frame has when it loads and doesn't
 * reliably re-layout afterwards. If it loads before the stylesheet applies (common in dev),
 * it renders at the browser's default 300×150 frame size in the corner of the box.
 * So we wait until the box is laid out and near the viewport, and reload the map if the box
 * is later resized substantially (window resize, rotating a phone, DevTools device mode).
 */
export function MapEmbed({ src, title }: { src: string; title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const loadedSize = useRef<{ w: number; h: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(box);

    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (!w || !h) return;
      const prev = loadedSize.current;
      if (!prev) {
        loadedSize.current = { w, h };
        return;
      }
      if (Math.abs(prev.w - w) > 40 || Math.abs(prev.h - h) > 40) {
        clearTimeout(timer);
        timer = setTimeout(() => {
          loadedSize.current = { w, h };
          setVersion((v) => v + 1); // remount the iframe so the map lays out at the new size
        }, 250);
      }
    });
    ro.observe(box);

    return () => {
      io.disconnect();
      ro.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative h-72 overflow-hidden rounded-3xl border border-bone-100/10 bg-ink-800 sm:h-96"
    >
      {visible && (
        <iframe
          key={version}
          src={src}
          title={title}
          width="100%"
          height="100%"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0 grayscale-[0.6] contrast-[1.05]"
        />
      )}
    </div>
  );
}
