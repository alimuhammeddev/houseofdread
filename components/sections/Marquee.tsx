import { Sparkle } from "lucide-react";

/** Slow, endlessly scrolling ribbon of treatments. Pauses on hover; static for reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 pr-10">
          <span className="font-serif text-2xl whitespace-nowrap italic text-plum-800 sm:text-3xl">{item}</span>
          <Sparkle className="size-3.5 shrink-0 fill-lavender-400 text-lavender-400" strokeWidth={1} aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group relative overflow-hidden border-y border-plum-900/10 bg-lavender-50 py-6">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-lavender-50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-lavender-50 to-transparent" />
    </div>
  );
}
