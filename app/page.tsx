import { piercingFaqs, dreadFaqs } from "@/lib/content";
import { allWork } from "@/lib/images";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Intro } from "@/components/sections/Intro";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { PiercingFeature } from "@/components/sections/PiercingFeature";
import { DreadsFeature } from "@/components/sections/DreadsFeature";
import { Gallery } from "@/components/sections/Gallery";
import { WhyUs } from "@/components/sections/WhyUs";
import { AboutArtist } from "@/components/sections/AboutArtist";
import { Testimonial } from "@/components/sections/Testimonial";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ContactSection } from "@/components/sections/ContactSection";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const faqTeaser = [piercingFaqs[0], piercingFaqs[1], piercingFaqs[2], dreadFaqs[3], dreadFaqs[2]];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <ServicesGrid />
      <PiercingFeature />
      <DreadsFeature />

      <section className="bg-bone-100 py-24 sm:py-32">
        <div className="shell">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro tone="light" label="Portfolio" title={<>Crafted With <span className="font-normal text-clay-500 italic">Creativity.</span></>}>
              <p>Real work from the studio — dreadlocks, body piercings and small tattoos. Tap any photo to view it in full.</p>
            </SectionIntro>
            <Reveal delay={0.1}>
              <ButtonLink href="/gallery" variant="outline-dark">
                View Full Gallery
              </ButtonLink>
            </Reveal>
          </div>
          <Gallery images={allWork} limit={12} tone="light" />
        </div>
      </section>

      <WhyUs />
      <AboutArtist />
      <Testimonial />

      <section className="bg-bone-100 py-24 sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionIntro tone="light" label="FAQs" title={<>Good <span className="font-normal text-clay-500 italic">to Know.</span></>}>
              <p>Answers to the questions clients ask most about piercings and dreadlocks.</p>
            </SectionIntro>
            <Reveal delay={0.1} className="mt-10">
              <ButtonLink href="/faqs" variant="outline-dark">
                All Questions
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <FaqAccordion items={faqTeaser} tone="light" />
          </Reveal>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
