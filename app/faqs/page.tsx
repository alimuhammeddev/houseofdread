import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { byId, studio } from "@/lib/images";
import { dreadFaqs, piercingFaqs } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/faqs",
  title: "Frequently Asked Questions",
  description:
    "Piercing and dreadlock FAQs: preparing for a piercing, pain, equipment, aftercare, age policy, how dreadlocks are made, extensions, locking time and maintenance.",
  image: studio.flyer.src,
});

const groups = [
  { id: "piercing", label: "House of Needles", title: "Piercing", items: piercingFaqs, image: byId("piercing-22") },
  { id: "dreadlocks", label: "House of Dreads", title: "Dreadlocks", items: dreadFaqs, image: byId("dreadlocks-23") },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...piercingFaqs, ...dreadFaqs].map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        label="FAQs"
        title={<>Questions, <span className="font-normal text-bronze-300 italic">answered.</span></>}
        lead="Everything you might want to know before your piercing or dreadlock appointment. Still unsure? Feel free to visit or message the studio."
        image={studio.flyer}
        imagePosition="50% 70%"
        crumbs={[{ label: "FAQs" }]}
      >
        <nav aria-label="FAQ sections" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-bone-100/20 px-5 py-2.5 font-mono text-[0.68rem] tracking-[0.18em] text-bone-100 uppercase transition-colors hover:border-bronze-300 hover:bg-bronze-300 hover:text-ink-950"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`${i % 2 ? "bg-bone-100" : "grain bg-ink-900"} py-24 sm:py-28`}>
          <div className="shell grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div>
              <Reveal>
                <p className={`label ${i % 2 ? "text-bronze-600" : "text-bronze-300"}`}>{g.label}</p>
                <h2 className={`display-lg mt-6 ${i % 2 ? "text-ink-950" : "text-bone-50"}`}>{g.title}</h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-10 hidden lg:block">
                <Photo image={g.image} sizes="28vw" className="aspect-[3/4] rounded-[999px_999px_1rem_1rem]" position="50% 35%" />
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <FaqAccordion items={g.items} tone={i % 2 ? "light" : "dark"} />
            </Reveal>
          </div>
        </section>
      ))}

      <CtaBand image={byId("piercing-05")} title={<>Still have <span className="font-normal italic">a question?</span></>} text="Message or call the studio — you're welcome to ask for advice before you book." />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
