import type { Metadata } from "next";
import { Clock3, Hand, Home, Palette, Scissors, Wrench } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { byId, dreadlocks } from "@/lib/images";
import { dreadFaqs, dreadPrices } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

export const metadata: Metadata = pageMetadata({
  path: "/dreadlocks",
  title: "Dreadlocks & Dreadlock Extensions in Peterborough",
  description:
    "House of Dreads: natural and synthetic dreadlocks, natural and synthetic extensions, maintenance, repairs and restyling in Peterborough. Crochet-hook locking; mobile appointments subject to availability.",
  keywords: ["loctician Peterborough", "synthetic dreadlocks Peterborough", "dreadlock maintenance Peterborough"],
  image: byId("dreadlocks-15").src,
});

const offers = [
  { icon: Hand, title: "Natural dreadlocks", text: "Your own hair, locked by hand, comb and crochet hook — smooth and tight at the end." },
  { icon: Palette, title: "Synthetic dreadlocks", text: "Synthetic dreadlocks in the colours, thickness and length you choose." },
  { icon: Scissors, title: "Natural & synthetic extensions", text: "Hair too short? Add length with extensions, colour-matched so it’s hard to tell which locks were added." },
  { icon: Clock3, title: "Maintenance & locking", text: "Keep your dreadlocks neat and tight with regular maintenance, charged at an hourly rate." },
  { icon: Wrench, title: "Repairs & restyling", text: "Want to extend, restyle or simply fix your existing dreadlocks? Ask for advice and a plan for your hair." },
  { icon: Home, title: "Mobile appointments", text: "This service can be mobile: visit the studio, or arrange a visit to your place, subject to availability." },
];

const steps = [
  { n: "01", title: "Consultation", text: "Ask for advice before you start your dreadlock journey — thickness, length, colour and whether extensions suit you." },
  { n: "02", title: "Initial locking", text: "A long, careful process: approximately 6–12 hours depending on your hair and the result you want. It can be split over 2 or 3 days." },
  { n: "03", title: "Maintenance", text: "Repairs and maintenance are much quicker — approximately 2–4 hours in one go." },
];

export default function DreadlocksPage() {
  return (
    <>
      <PageHero
        label="House of Dreads"
        title={<>Dread<span className="font-normal text-bronze-300 italic">locks.</span></>}
        lead="Whether you're beginning your dreadlock journey, looking for extensions or refreshing an existing style, discover dreadlock services tailored to your preferences."
        image={byId("dreadlocks-07")}
        imagePosition="50% 20%"
        crumbs={[{ label: "Dreadlocks" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact?service=natural-dreads#enquire">Book a Consultation</ButtonLink>
          <ButtonLink href="/dreadlocks/prices" variant="outline-light">
            Dreadlock Prices
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-umber-900 py-24 sm:py-32">
        <div className="shell">
          <SectionIntro label="Services" title={<>Created, extended, <span className="font-normal text-bronze-300 italic">restyled.</span></>}>
            <p>Natural or synthetic hair, thinner or thicker, longer or shorter — it&rsquo;s entirely up to you.</p>
          </SectionIntro>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-bone-100/10 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o, i) => (
              <Reveal as="li" key={o.title} delay={(i % 3) * 0.06} className="group bg-umber-900 p-8 transition-colors duration-500 hover:bg-umber-800">
                <o.icon className="size-6 text-bronze-300 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 font-display text-2xl font-semibold text-bone-50">{o.title}</h3>
                <p className="mt-2 leading-relaxed text-bone-200/70">{o.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bone-100 py-24 text-ink-900 sm:py-32">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="grid grid-cols-2 gap-4">
            <ImageReveal className="row-span-2">
              <Photo image={byId("dreadlocks-13")} sizes="(min-width: 1024px) 22vw, 46vw" className="h-full min-h-80 rounded-3xl" position="50% 30%" />
            </ImageReveal>
            <ImageReveal delay={0.1}>
              <Photo image={byId("dreadlocks-12")} sizes="(min-width: 1024px) 22vw, 46vw" className="aspect-square rounded-3xl" />
            </ImageReveal>
            <ImageReveal delay={0.2}>
              <Photo image={byId("dreadlocks-14")} sizes="(min-width: 1024px) 22vw, 46vw" className="aspect-square rounded-3xl" position="50% 30%" />
            </ImageReveal>
          </div>
          <div>
            <SectionIntro tone="light" label="The Process" title={<>How your dreads <span className="font-normal text-clay-500 italic">come to life.</span></>} />
            <ol className="mt-12 space-y-0 border-t border-ink-900/15">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 0.08} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-ink-900/15 py-7">
                  <span className="font-display text-3xl text-clay-500 italic">{s.n}</span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink-950">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-700/80">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-6 text-sm text-ink-700/70">
              Appointment times vary with each client&rsquo;s hair and the result they want.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain bg-ink-950 py-24 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
          <SectionIntro label="Pricing" title={<>From <span className="font-normal text-bronze-300 italic">£100.</span></>}>
            <p>
              Natural dreads and extensions start from £100 for short hair, £150 for shoulder length and £200 below the
              shoulder. Maintenance and locking is £30 per hour.
            </p>
          </SectionIntro>
          <Reveal delay={0.1} className="rounded-3xl border border-bone-100/10 p-8">
            <p className="text-bone-200/75">{dreadPrices.note}</p>
            <div className="mt-6">
              <ButtonLink href="/dreadlocks/prices">View Dreadlock Prices</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bone-100 py-24 sm:py-32">
        <div className="shell">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro tone="light" label="Dreadlocks Portfolio" title="Recent Dreadlocks" />
            <Reveal>
              <ButtonLink href="/gallery/dreadlocks" variant="outline-dark">
                Full Dreadlocks Portfolio
              </ButtonLink>
            </Reveal>
          </div>
          <Gallery images={dreadlocks} limit={8} filters={false} tone="light" />
        </div>
      </section>

      <section className="bg-ink-950 py-24 sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionIntro label="Dreadlocks FAQs" title={<>Your questions, <span className="font-normal text-bronze-300 italic">answered.</span></>} />
          <Reveal delay={0.1}>
            <FaqAccordion items={dreadFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand image={byId("dreadlocks-21")} title={<>Start your <span className="font-normal italic">dreadlock journey.</span></>} />
    </>
  );
}
