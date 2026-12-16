import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { byId } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

const houses = [
  {
    name: "House of Needles",
    lead: "Body piercing, microdermal implants and small tattoos.",
    text: "All types of body piercing and microdermal implants by a CPD-certified piercer, with hypoallergenic titanium jewellery and full aftercare information — plus simple, beautiful small tattoos of your choice.",
    image: byId("piercing-13"),
    href: "/piercing",
    position: "50% 35%",
  },
  {
    name: "House of Dreads",
    lead: "Natural and synthetic dreadlocks, extensions, maintenance and restyling.",
    text: "Hair locked by hand, comb and crochet hook. Create, extend, restyle or simply fix your dreadlocks — natural or synthetic hair, in the studio or, subject to availability, at your place.",
    image: byId("dreadlocks-18"),
    href: "/dreadlocks",
    position: "50% 25%",
  },
];

/** Brand introduction: one studio, two identities. Light section for contrast. */
export function Intro() {
  return (
    <section className="bg-bone-100 py-24 text-ink-900 sm:py-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="label text-bronze-600">Our Story</p>
            <h2 className="display-lg mt-6 text-ink-950">
              More Than a Studio. <span className="font-normal text-clay-500 italic">A Place to Express Yourself.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="self-end text-lg leading-relaxed text-ink-700/85">
            <p>
              House of Needles is a piercing studio, tattoo and dreadlocks service in the heart of Peterborough. Every
              appointment is with an experienced piercer, tattoo artist and dreadlock loctician — committed to high-quality
              work and an unforgettable experience in a welcoming, inclusive space.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-8 lg:gap-16">
          {houses.map((h, i) => (
            <article key={h.name} className={`group ${i === 1 ? "md:mt-28" : ""}`}>
              <ImageReveal delay={i * 0.1}>
                <Link href={h.href} aria-label={`${h.name} — learn more`} className="block overflow-hidden rounded-2xl">
                  <Photo
                    image={h.image}
                    sizes="(min-width: 768px) 45vw, 92vw"
                    position={h.position}
                    className="aspect-[4/5]"
                    imgClassName="grayscale-[0.15] transition-transform duration-[1.6s] ease-lux group-hover:scale-105"
                  />
                </Link>
              </ImageReveal>
              <Reveal delay={0.1}>
                <p className="mt-8 font-mono text-[0.68rem] tracking-[0.26em] text-bronze-600 uppercase">0{i + 1} — Identity</p>
                <h3 className="mt-3 font-display text-4xl font-semibold text-ink-950 sm:text-5xl">{h.name}</h3>
                <p className="mt-4 text-lg font-medium text-ink-800">{h.lead}</p>
                <p className="mt-3 leading-relaxed text-ink-700/80">{h.text}</p>
                <Link
                  href={h.href}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] text-ink-950 uppercase"
                >
                  <span className="link-line pb-1">Discover {h.name.replace("House of ", "")}</span>
                  <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
