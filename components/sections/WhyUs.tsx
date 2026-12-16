import { Gem, HeartHandshake, ShieldCheck, Sparkle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const reasons = [
  {
    icon: Sparkle,
    title: "Experience & Expertise",
    text: "An experienced practitioner offering body piercing, small tattoos and dreadlock services — one artist, three crafts, consistent care.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Hygiene",
    text: "A studio licensed by Peterborough City Council. Tools and jewellery sterilised in a Type B pressure autoclave; every needle sterile and single-use.",
  },
  {
    icon: Gem,
    title: "Quality Jewellery",
    text: "High-quality hypoallergenic titanium jewellery from a trusted UK supplier — included in every piercing price.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Experience",
    text: "Individual attention, honest advice before you commit, and full aftercare information after every appointment.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-bone-200 py-24 text-ink-900 sm:py-32">
      <div className="shell">
        <SectionIntro
          tone="light"
          label="Why Choose Us"
          title={
            <>
              Professional Care. <span className="font-normal text-clay-500 italic">Individual Expression.</span>
            </>
          }
        />

        <ul className="mt-16 grid border-t border-ink-900/15 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={i * 0.08}
              className="group relative border-b border-ink-900/15 py-10 sm:px-8 sm:odd:border-r lg:border-r lg:border-b-0 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-mono text-[0.66rem] tracking-[0.24em] text-bronze-600">0{i + 1}</span>
              <span className="mt-8 flex size-14 items-center justify-center rounded-full border border-ink-900/15 text-clay-500 transition-[background-color,color,border-color] duration-500 ease-lux group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-bronze-300">
                <r.icon className="size-6" strokeWidth={1.4} aria-hidden />
              </span>
              <h3 className="mt-8 font-display text-2xl font-semibold text-ink-950">{r.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-700/80">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
