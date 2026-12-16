import type { Metadata } from "next";
import { Check } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { byId, piercings, studio } from "@/lib/images";
import { piercingFaqs } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { StudioStandards } from "@/components/sections/StudioStandards";
import { VnsSection } from "@/components/sections/VnsSection";
import { Gallery } from "@/components/sections/Gallery";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

export const metadata: Metadata = pageMetadata({
  path: "/piercing",
  title: "Body Piercing & Microdermal Implants in Peterborough",
  description:
    "Professional body piercing and microdermal implants in Peterborough by a CPD-certified piercer. Licensed studio, sterile single-use needles, autoclave-sterilised tools and hypoallergenic titanium jewellery.",
  keywords: ["ear piercing Peterborough", "septum piercing Peterborough", "dermal anchor Peterborough"],
  image: byId("piercing-14").src,
});

const offers = [
  {
    title: "Body Piercing",
    text: "All types of body piercing — ear, facial, body and genital — performed with sterile, single-use needles.",
    points: ["Lobes, helix, daith & cartilage", "Nostril, septum, lip, tongue & brow", "Navel, nipple & surface bars", "Genital piercings"],
    image: byId("piercing-16"),
  },
  {
    title: "Microdermal Implants",
    text: "Single-point dermal anchors and divers that sit flat to the skin, plus professional dermal removal.",
    points: ["Dermal anchors & divers", "Multiple anchors at a reduced price each", "Dermal implant removal"],
    image: byId("piercing-18"),
  },
  {
    title: "Jewellery & Changes",
    text: "Every piercing price includes basic titanium jewellery. Already healed? Pop in for a jewellery change.",
    points: ["Hypoallergenic titanium jewellery", "From a trusted UK supplier", "Jewellery changes from £7"],
    image: byId("piercing-08"),
  },
];

export default function PiercingPage() {
  return (
    <>
      <PageHero
        label="House of Needles"
        title={<>Body <span className="font-normal text-bronze-300 italic">Piercing.</span></>}
        lead="From your first piercing to your next addition: a personalised experience with professional piercing, carefully selected titanium jewellery and detailed aftercare guidance."
        image={byId("piercing-14")}
        imagePosition="50% 35%"
        crumbs={[{ label: "Piercing" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact?service=body-piercing#enquire">Book a Piercing</ButtonLink>
          <ButtonLink href="/piercing/prices" variant="outline-light">
            Piercing Price List
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-bone-200 py-24 sm:py-32">
        <div className="shell">
          <SectionIntro tone="light" label="What We Offer" title={<>Precision, <span className="font-normal text-clay-500 italic">placed with care.</span></>} />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {offers.map((o, i) => (
              <Reveal as="article" key={o.title} delay={i * 0.08} className="group overflow-hidden rounded-3xl bg-ink-950">
                <Photo image={o.image} sizes="(min-width: 1024px) 30vw, 92vw" className="aspect-[4/3]" imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-105" />
                <div className="p-8">
                  <h3 className="font-display text-3xl font-semibold text-bone-50">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-bone-200/70">{o.text}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-bone-100/10 pt-6 text-[0.94rem] text-bone-100/85">
                    {o.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone-100 py-24 text-ink-900 sm:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <SectionIntro
              tone="light"
              label="Hygiene & Standards"
              title={<>Clean. Sterile. <span className="font-normal text-clay-500 italic">Licensed.</span></>}
            >
              <p>
                The studio meets strict cleanliness requirements and is licensed by Peterborough City Council. These are the
                standards behind every piercing.
              </p>
            </SectionIntro>
            <ImageReveal>
              <Photo image={studio.chair} sizes="(min-width: 1024px) 36vw, 92vw" className="aspect-[16/10] rounded-3xl" position="50% 60%" />
            </ImageReveal>
          </div>
          <div className="mt-16">
            <StudioStandards />
          </div>
        </div>
      </section>

      <VnsSection />

      <section className="bg-bone-100 py-24 sm:py-32">
        <div className="shell">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro tone="light" label="Piercing Portfolio" title="Recent Piercings" />
            <Reveal>
              <ButtonLink href="/gallery/body-piercing" variant="outline-dark">
                Full Piercing Portfolio
              </ButtonLink>
            </Reveal>
          </div>
          <Gallery images={piercings} limit={8} filters={false} tone="light" />
        </div>
      </section>

      <section className="bg-ink-950 py-24 sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionIntro label="Piercing FAQs" title={<>Before you <span className="font-normal text-bronze-300 italic">book.</span></>}>
            <p>Preparation, pain, equipment, aftercare and age policy.</p>
          </SectionIntro>
          <Reveal delay={0.1}>
            <FaqAccordion items={piercingFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand image={byId("piercing-25")} title={<>Your next piercing <span className="font-normal italic">starts here.</span></>} />
    </>
  );
}
