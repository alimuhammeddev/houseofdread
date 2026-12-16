import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { photos, type PhotoKey } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const serviceKeys = ["nails", "piercing", "pedicure"] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export const serviceImages: Record<ServiceKey, PhotoKey> = {
  nails: "pastelPink",
  piercing: "goldHuggies",
  pedicure: "pedicure",
};

export async function ServicesSection() {
  const { locale, dict } = await getDictionary();
  const t = dict.services;

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 lg:py-36">
      <div className="container-lux">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} id="services-title" className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-plum-600">{t.text}</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:items-start md:gap-6 lg:mt-24 lg:gap-10">
          {serviceKeys.map((key, i) => {
            const item = t.items[key];
            return (
              <Reveal as="li" key={key} delay={i * 0.12} className={i === 1 ? "md:mt-20" : i === 2 ? "md:mt-10" : ""}>
                <article className="group relative flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
                    <Photo
                      src={photos[serviceImages[key]]}
                      alt={item.imageAlt}
                      sizes="(min-width: 768px) 30vw, 92vw"
                      className="h-full w-full"
                      imgClassName="transition-transform duration-1400 ease-lux group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-plum-900/55 via-plum-900/0 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                    />
                    <span className="absolute bottom-5 left-6 font-serif text-6xl text-ivory/95 italic">
                      {item.number}
                    </span>
                    <span
                      aria-hidden
                      className="absolute right-5 bottom-6 flex size-12 items-center justify-center rounded-full bg-ivory text-plum-900 transition-all duration-700 ease-lux group-hover:rotate-45 group-hover:bg-lavender-200"
                    >
                      <ArrowUpRight className="size-5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col border-x border-b border-plum-900/10 bg-porcelain px-6 pt-7 pb-8 transition-colors duration-700 group-hover:bg-lavender-50">
                    <h3 className="text-3xl">{item.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-plum-600">{item.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-full border border-plum-900/10 bg-ivory px-3 py-1.5 text-xs text-plum-700"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                      <span className="text-xs text-plum-500">{dict.common.contactForDetails}</span>
                      <Link
                        href={href(locale, `/services#${key}`)}
                        className="text-[0.72rem] font-semibold tracking-[0.16em] text-plum-900 uppercase after:absolute after:inset-0 after:content-['']"
                      >
                        <span className="link-underline pb-1">{t.explore}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
