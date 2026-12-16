import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { byId, studio } from "@/lib/images";
import { dreadPrices } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/dreadlocks/prices",
  title: "Dreadlocks Price List",
  description:
    "Dreadlock prices in Peterborough: natural dreads and extensions from £100 (short), £150 (medium) and £200 (long). Maintenance and locking £30 per hour.",
  keywords: ["dreadlocks price Peterborough", "dreadlock extensions price"],
  image: byId("dreadlocks-05").src,
});

const lengths = [
  { ...dreadPrices.extensions.rows[0], image: byId("dreadlocks-19"), position: "50% 30%" },
  { ...dreadPrices.extensions.rows[1], image: byId("dreadlocks-02"), position: "50% 40%" },
  { ...dreadPrices.extensions.rows[2], image: byId("dreadlocks-04"), position: "50% 40%" },
];

export default function DreadlockPricesPage() {
  return (
    <>
      <PageHero
        label="House of Dreads · Price List"
        title={<>Dreadlock <span className="font-normal text-bronze-300 italic">Prices.</span></>}
        lead={dreadPrices.note}
        image={studio.dreadsMood}
        imagePosition="60% 50%"
        crumbs={[{ label: "Dreadlocks", href: "/dreadlocks" }, { label: "Price List" }]}
      >
        <ButtonLink href="/contact?service=natural-dreads#enquire">Book a Consultation</ButtonLink>
      </PageHero>

      <section className="bg-bone-100 py-20 text-ink-900 sm:py-28">
        <div className="shell">
          <Reveal>
            <p className="label text-bronze-600">01</p>
            <h2 className="display-md mt-5 text-ink-950">{dreadPrices.extensions.title}</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {lengths.map((l, i) => (
              <Reveal as="article" key={l.item} delay={i * 0.08} className="group overflow-hidden rounded-3xl border border-ink-900/12 bg-bone-50">
                <Photo
                  image={l.image}
                  sizes="(min-width: 768px) 30vw, 92vw"
                  position={l.position}
                  className="aspect-[4/5]"
                  imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-105"
                />
                <div className="flex items-end justify-between gap-4 p-7">
                  <div>
                    <h3 className="font-display text-3xl font-semibold text-ink-950">{l.item}</h3>
                    <p className="mt-1 text-ink-700/70">{l.detail}</p>
                  </div>
                  <p className="text-right">
                    <span className="block font-mono text-[0.62rem] tracking-[0.22em] text-ink-700/60 uppercase">From</span>
                    <span className="font-display text-4xl text-clay-500">{l.price.replace("From ", "")}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-3xl bg-ink-950 p-8 text-bone-100 sm:p-10">
              <p className="label text-bronze-300">02</p>
              <h2 className="display-md mt-5 text-bone-50">{dreadPrices.maintenance.title}</h2>
              <div className="mt-8 flex items-baseline gap-3 border-t border-bone-100/10 pt-6">
                <span className="font-display text-6xl text-bronze-300">{dreadPrices.maintenance.price}</span>
                <span className="text-bone-200/70">{dreadPrices.maintenance.unit} · {dreadPrices.maintenance.detail.toLowerCase()}</span>
              </div>
              <p className="mt-6 leading-relaxed text-bone-200/70">
                Maintenance and repairs usually take approximately 2–4 hours in one go, depending on your hair and the work
                required.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl border border-ink-900/12 p-8 sm:p-10">
              <p className="label text-bronze-600">03</p>
              <h2 className="display-md mt-5 text-ink-950">Everything else</h2>
              <p className="mt-6 leading-relaxed text-ink-700/80">
                Synthetic dreadlocks, synthetic extensions, restyling and mobile appointments are priced individually.
              </p>
              <p className="mt-4 font-display text-2xl text-clay-500 italic">Contact us for pricing.</p>
              <div className="mt-8">
                <ButtonLink href="/contact?service=advice#enquire" variant="outline-dark">
                  Ask for a Quote
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-10 rounded-3xl border border-dashed border-ink-900/20 p-6 text-center text-ink-700/80">
            {dreadPrices.note}
          </Reveal>
        </div>
      </section>

      <CtaBand image={byId("dreadlocks-24")} title={<>Let&rsquo;s talk <span className="font-normal italic">about your hair.</span></>} />
    </>
  );
}
