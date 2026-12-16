import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { byId, studio } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";
import { AboutArtist } from "@/components/sections/AboutArtist";
import { StudioStandards } from "@/components/sections/StudioStandards";
import { Testimonial } from "@/components/sections/Testimonial";
import { CtaBand } from "@/components/sections/CtaBand";
import { NaturalPhoto, Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About the Studio & the Artist",
  description:
    "Meet Dorota — experienced piercer, tattoo artist and dreadlock loctician at House of Needles / House of Dreads, a licensed studio inside Broadway Beauty Clinic, Peterborough.",
  image: studio.dorota.src,
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title={<>One Studio. <span className="font-normal text-bronze-300 italic">Two Houses.</span></>}
        lead="House of Needles is a piercing studio, tattoo and dreadlocks service — run by one experienced artist with three crafts, in a welcoming and inclusive space on the 2nd floor of Broadway Beauty Clinic, Peterborough."
        image={studio.dorotaEar}
        imagePosition="50% 25%"
        crumbs={[{ label: "About" }]}
      />

      <AboutArtist showLink={false} />

      <section className="bg-bone-100 py-24 text-ink-900 sm:py-32">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="label text-bronze-600">House of Needles</p>
            <h2 className="display-md mt-5 text-ink-950">Piercing &amp; small tattoos</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-700/85">
              <p>
                A CPD-certified body piercer, performing all types of body piercing and microdermal implants. If you&rsquo;re
                still unsure whether a piercing is right for you, or what it&rsquo;s going to be like, you&rsquo;re welcome to
                visit or message first.
              </p>
              <p>
                Small tattoos are offered too. They can be combined with your piercing — in your ear, for example, or with
                microdermal implants — or be a simple, beautiful design of your choice, wherever you want it.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label text-bronze-600">House of Dreads</p>
            <h2 className="display-md mt-5 text-ink-950">Dreadlocks &amp; extensions</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-700/85">
              <p>
                An experienced loctician, locking hair with hands, comb and crochet hook. Whether you want to create, extend,
                restyle or simply fix your dreadlocks, this is the place.
              </p>
              <p>
                Natural and synthetic hair are both welcome — feel free to ask for advice before you start your dreadlock
                journey. The service can be mobile, so you can visit the studio or arrange a visit to your place.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grain bg-ink-900 py-24 sm:py-32">
        <div className="shell">
          <SectionIntro label="Inside the Studio" title={<>A space with <span className="font-normal text-bronze-300 italic">character.</span></>}>
            <p>Vintage newsprint walls, gold mirrors and display ears dressed in titanium — a studio that feels personal.</p>
          </SectionIntro>
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            <ImageReveal className="col-span-2 row-span-2">
              <Photo image={studio.chair} sizes="(min-width: 768px) 46vw, 92vw" className="h-full min-h-96 rounded-3xl" position="50% 55%" />
            </ImageReveal>
            <ImageReveal delay={0.08}>
              <Photo image={studio.jewelleryWall} sizes="(min-width: 768px) 23vw, 46vw" className="aspect-[3/4] rounded-3xl" position="50% 60%" />
            </ImageReveal>
            <ImageReveal delay={0.16}>
              <Photo image={studio.flyer} sizes="(min-width: 768px) 23vw, 46vw" className="aspect-[3/4] rounded-3xl" position="50% 70%" />
            </ImageReveal>
            <ImageReveal delay={0.2} className="col-span-2">
              <Photo image={studio.patents} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[16/9] rounded-3xl" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="bg-bone-100 py-24 text-ink-900 sm:py-32">
        <div className="shell">
          <SectionIntro tone="light" label="Standards" title={<>Professional care, <span className="font-normal text-clay-500 italic">every time.</span></>} />
          <div className="mt-16">
            <StudioStandards />
          </div>
        </div>
      </section>

      <Testimonial />

      <section className="bg-ink-950 py-24 sm:py-28">
        <div className="shell grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal className="mx-auto w-full max-w-sm">
            <NaturalPhoto image={studio.reception} sizes="(min-width: 768px) 24rem, 92vw" className="rounded-3xl" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label text-bronze-300">Where to Find Us</p>
            <h2 className="display-md mt-5 text-bone-50">2nd floor, inside Broadway Beauty Clinic</h2>
            <p className="mt-6 text-lg leading-relaxed text-bone-200/75">
              37 Broadway, Peterborough PE1 1SQ. Head up to the 2nd floor of Broadway Beauty Clinic — the studio is inside.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand image={byId("tattoos-21")} />
    </>
  );
}
