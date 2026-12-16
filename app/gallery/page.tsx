import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { allWork, byId, galleryCategories } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/gallery",
  title: "Gallery — Dreadlocks, Body Piercing & Small Tattoos",
  description:
    "Portfolio of real work from House of Needles / House of Dreads in Peterborough: dreadlocks and extensions, body piercings, microdermals and small tattoos.",
  image: byId("dreadlocks-15").src,
});

const covers = {
  dreadlocks: { image: byId("dreadlocks-15"), position: "50% 30%" },
  piercing: { image: byId("piercing-13"), position: "50% 40%" },
  tattoos: { image: byId("tattoos-18"), position: "50% 50%" },
} as const;

export default function GalleryPage() {
  return (
    <>
      <PageHero
        label="Portfolio"
        title={<>Crafted With <span className="font-normal text-bronze-300 italic">Creativity.</span></>}
        lead="Every photograph here is real work from the studio. Filter by craft, or open any image to see it in full."
        crumbs={[{ label: "Gallery" }]}
      />

      {/* Featured asymmetric category covers */}
      <section className="bg-ink-950 pb-16">
        <div className="shell grid gap-4 md:grid-cols-[1.3fr_1fr_1fr] md:grid-rows-1">
          {galleryCategories.map((c, i) => {
            const cover = covers[c.key];
            return (
              <Reveal key={c.key} delay={i * 0.08} className={i === 0 ? "md:row-span-1" : i === 1 ? "md:mt-16" : "md:mt-8"}>
                <Link href={`/gallery/${c.slug}`} className="group relative block overflow-hidden rounded-3xl">
                  <Photo
                    image={cover.image}
                    sizes="(min-width: 768px) 36vw, 92vw"
                    position={cover.position}
                    className={i === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}
                    imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                    <span>
                      <span className="block font-mono text-[0.62rem] tracking-[0.24em] text-bronze-300 uppercase">
                        {c.images.length} photos
                      </span>
                      <span className="mt-2 block font-display text-3xl font-semibold text-bone-50 sm:text-4xl">{c.label}</span>
                    </span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-bone-100/30 text-bone-50 transition-[transform,background-color,color] duration-500 ease-lux group-hover:rotate-45 group-hover:bg-bronze-300 group-hover:text-ink-950">
                      <ArrowUpRight className="size-4" strokeWidth={1.6} aria-hidden />
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-bone-100 py-20 sm:py-28">
        <div className="shell">
          <Gallery images={allWork} tone="light" />
        </div>
      </section>

      <CtaBand image={byId("tattoos-05")} title={<>Inspired? <span className="font-normal italic">Let&rsquo;s talk.</span></>} />
    </>
  );
}
