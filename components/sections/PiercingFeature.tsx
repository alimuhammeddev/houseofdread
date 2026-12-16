import { Gem, Repeat2, ShieldCheck, Sparkles, Syringe, FileHeart } from "lucide-react";
import { byId, studio } from "@/lib/images";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const highlights = [
  { icon: Sparkles, title: "Professional piercing", text: "All types of body piercing, from first lobes to curated ears and facial work." },
  { icon: Syringe, title: "Microdermal implants", text: "Single-point dermal anchors and divers, placed with precision." },
  { icon: Gem, title: "Titanium jewellery", text: "High-quality hypoallergenic titanium from a trusted UK supplier." },
  { icon: Repeat2, title: "Jewellery changes", text: "Swap or upgrade jewellery in existing, healed piercings." },
  { icon: ShieldCheck, title: "Hygiene & sterilisation", text: "Type B pressure autoclave, sterile single-use needles, licensed studio." },
  { icon: FileHeart, title: "Personalised aftercare", text: "Full aftercare information for your new piercing after every procedure." },
];

/** Feature section for body piercing: editorial image stack + highlights grid. */
export function PiercingFeature() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="shell grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-6 gap-4">
            <ImageReveal className="col-span-4">
              <Photo image={byId("piercing-11")} sizes="(min-width: 1024px) 30vw, 60vw" className="aspect-[3/4] rounded-2xl" position="50% 40%" />
            </ImageReveal>
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <ImageReveal delay={0.1}>
                <Photo image={byId("piercing-19")} sizes="(min-width: 1024px) 14vw, 30vw" className="aspect-[3/4] rounded-2xl" />
              </ImageReveal>
              <ImageReveal delay={0.2}>
                <Photo image={byId("piercing-23")} sizes="(min-width: 1024px) 14vw, 30vw" className="aspect-square rounded-2xl" />
              </ImageReveal>
            </div>
            <ImageReveal delay={0.15} className="col-span-3 col-start-2 -mt-24">
              <Photo image={studio.jewelleryWall} sizes="(min-width: 1024px) 22vw, 45vw" className="aspect-[4/3] rounded-2xl border-4 border-ink-950" position="50% 55%" />
            </ImageReveal>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionIntro label="House of Needles · Body Piercing" title={<>Make Your <span className="font-normal text-bronze-300 italic">Statement.</span></>}>
            <p>
              Whether it&rsquo;s your very first piercing or the next piece of a curated ear, every procedure is carried out
              by a CPD-certified piercer in a studio licensed by Peterborough City Council — with needles, never guns.
            </p>
          </SectionIntro>

          <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 0.05} className="border-t border-bone-100/10 pt-5">
                <h.icon className="size-5 text-bronze-300" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-4 font-display text-xl font-semibold text-bone-50">{h.title}</h3>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-bone-200/65">{h.text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/piercing/prices">View Piercing Prices</ButtonLink>
            <ButtonLink href="/gallery/body-piercing" variant="outline-light">
              Piercing Portfolio
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
