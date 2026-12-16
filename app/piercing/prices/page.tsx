import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Gem } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { byId, studio } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";
import { PiercingPriceTables } from "@/components/sections/PriceTables";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/piercing/prices",
  title: "Piercing Price List",
  description:
    "Body piercing prices in Peterborough including basic titanium jewellery: ear, facial, body, dermal and genital piercings, plus jewellery changes.",
  keywords: ["piercing prices Peterborough", "dermal anchor price Peterborough"],
  image: studio.priceList.src,
});

export default function PiercingPricesPage() {
  return (
    <>
      <PageHero
        label="House of Needles · Price List"
        title={<>Piercing <span className="font-normal text-bronze-300 italic">Prices.</span></>}
        lead={
          <p className="flex items-start gap-3">
            <Gem className="mt-1.5 size-5 shrink-0 text-bronze-300" strokeWidth={1.5} aria-hidden />
            All prices include basic titanium jewellery.
          </p>
        }
        image={byId("piercing-12")}
        crumbs={[{ label: "Piercing", href: "/piercing" }, { label: "Price List" }]}
      >
        <ButtonLink href="/contact?service=body-piercing#enquire">Book a Piercing</ButtonLink>
      </PageHero>

      <section className="bg-bone-100 py-20 text-ink-900 sm:py-28">
        <div className="shell">
          <PiercingPriceTables />

          <Reveal className="mt-10 grid gap-8 rounded-3xl border border-ink-900/12 p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-3 text-ink-700/85">
              <p>
                <sup className="text-clay-500">†</sup> <strong className="text-ink-950">Daith — VNS session:</strong> a one-hour
                appointment including consultation, elements of acupuncture, piercing and aftercare.{" "}
                <Link href="/piercing#daith-vns" className="link-line text-clay-500">More about this session</Link>.
              </p>
              <p className="text-sm">
                Not sure which piercing or jewellery is right for you? Feel free to visit or message the studio for advice before
                booking. For any service not listed, please contact us for pricing.
              </p>
            </div>
            <a
              href={studio.priceList.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group mx-auto block w-36 overflow-hidden rounded-xl border border-ink-900/12 md:mx-0"
              aria-label="Open the original price list graphic in a new tab"
            >
              <Image
                src={studio.priceList.src}
                alt={studio.priceList.alt}
                width={studio.priceList.width}
                height={studio.priceList.height}
                sizes="144px"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
              />
              <span className="block bg-ink-950 py-2 text-center font-mono text-[0.58rem] tracking-[0.18em] text-bone-100 uppercase">
                Original list
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <CtaBand image={byId("piercing-15")} />
    </>
  );
}
