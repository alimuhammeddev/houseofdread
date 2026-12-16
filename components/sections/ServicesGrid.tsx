import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/content";
import { byId } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const imageFor = {
  piercing: { image: byId("piercing-20"), position: "50% 40%" },
  dreadlocks: { image: byId("dreadlocks-17"), position: "50% 30%" },
  tattoos: { image: byId("tattoos-13"), position: "50% 45%" },
} as const;

/** Three interactive service cards: image zooms and an inner panel slides up on hover/focus. */
export function ServicesGrid() {
  return (
    <section id="services" className="bg-bone-200 py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro tone="light" label="Services" title={<>Discover <span className="font-normal text-clay-500 italic">What We Do.</span></>} />
          <Reveal delay={0.1} className="max-w-sm text-ink-700">
            Three crafts under one roof — each appointment personalised to you, from first consultation to aftercare.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => {
            const img = imageFor[s.key];
            return (
              <Reveal key={s.key} delay={i * 0.1} as="article" className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-950/10 bg-ink-950 transition-colors duration-500 hover:border-bronze-400/60">
                <div className="relative overflow-hidden">
                  <Photo
                    image={img.image}
                    sizes="(min-width: 1024px) 30vw, 92vw"
                    position={img.position}
                    className="aspect-[4/3.4]"
                    imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-ink-950/75 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.22em] text-bone-100 uppercase backdrop-blur-sm">
                    {s.house}
                  </span>
                  <span className="text-outline absolute right-4 bottom-1 font-display text-7xl leading-none font-semibold text-bone-50/80">
                    {s.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="font-display text-3xl font-semibold text-bone-50">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-bone-200/70">{s.description}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-bone-100/10 pt-6 text-[0.92rem] text-bone-100/85">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={s.href}
                    className="mt-auto flex items-center justify-between gap-4 pt-8 font-mono text-[0.7rem] tracking-[0.18em] text-bronze-300 uppercase after:absolute after:inset-0 after:content-['']"
                  >
                    {s.cta}
                    <span className="flex size-10 items-center justify-center rounded-full border border-bronze-300/40 transition-[background-color,color,transform] duration-500 ease-lux group-hover:rotate-45 group-hover:bg-bronze-300 group-hover:text-ink-950">
                      <ArrowUpRight className="size-4" strokeWidth={1.6} aria-hidden />
                    </span>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
