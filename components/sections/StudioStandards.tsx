import { BadgeCheck } from "lucide-react";
import { standards } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** The studio's published hygiene and quality standards, as a numbered grid. */
export function StudioStandards({ tone = "light" }: { tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <ul className={`grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-3 ${light ? "bg-ink-900/12" : "bg-bone-100/10"}`}>
      {standards.map((s, i) => (
        <Reveal as="li" key={s.title} delay={(i % 3) * 0.06} className={`p-8 ${light ? "bg-bone-100" : "bg-ink-900"}`}>
          <div className="flex items-center justify-between">
            <BadgeCheck className={`size-6 ${light ? "text-clay-500" : "text-bronze-300"}`} strokeWidth={1.4} aria-hidden />
            <span className={`font-mono text-[0.64rem] tracking-[0.24em] ${light ? "text-ink-700/50" : "text-ash-400"}`}>0{i + 1}</span>
          </div>
          <h3 className={`mt-6 font-display text-2xl font-semibold ${light ? "text-ink-950" : "text-bone-50"}`}>{s.title}</h3>
          <p className={`mt-2 leading-relaxed ${light ? "text-ink-700/80" : "text-bone-200/70"}`}>{s.text}</p>
        </Reveal>
      ))}
    </ul>
  );
}
