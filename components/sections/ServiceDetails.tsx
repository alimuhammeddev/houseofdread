import { Check, Info } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { photos } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { serviceImages, serviceKeys } from "./ServicesSection";

const enquiryService = { nails: "nails", piercing: "piercing", pedicure: "pedicure" } as const;
const detailImages = { nails: photos.lavenderGlitter, piercing: photos.fineJewellery, pedicure: photos.spaFlatlay };

/** Alternating editorial blocks, one per treatment, each with an anchor (#nails, #piercing, #pedicure). */
export async function ServiceDetails() {
  const { locale, dict } = await getDictionary();
  const t = dict.services;

  return (
    <div className="space-y-28 pb-24 lg:space-y-40 lg:pb-36">
      {serviceKeys.map((key, i) => {
        const item = t.items[key];
        const flip = i % 2 === 1;
        const note = "note" in item ? item.note : undefined;
        return (
          <section key={key} id={key} aria-labelledby={`${key}-title`} className="container-lux">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={`relative lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                <ImageReveal className={`relative aspect-[4/5] overflow-hidden ${i === 1 ? "rounded-b-full" : "rounded-t-full"}`}>
                  <Photo
                    src={photos[serviceImages[key]]}
                    alt={item.imageAlt}
                    sizes="(min-width: 1024px) 45vw, 92vw"
                    className="h-full w-full"
                  />
                </ImageReveal>
                <ImageReveal
                  delay={0.25}
                  className={`absolute -bottom-8 aspect-square w-[36%] overflow-hidden rounded-full border-[6px] border-ivory ${
                    flip ? "-left-4 sm:-left-8" : "-right-4 sm:-right-8"
                  }`}
                >
                  <Photo src={detailImages[key]} alt="" sizes="16rem" className="h-full w-full" />
                </ImageReveal>
              </div>

              <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                <Reveal>
                  <span className="font-serif text-7xl text-lavender-300 italic">{item.number}</span>
                  <h2 id={`${key}-title`} className="mt-2 text-5xl leading-[1.02] sm:text-6xl">
                    {item.title}
                  </h2>
                  <p className="mt-6 text-lg leading-relaxed text-plum-600">{item.long}</p>
                </Reveal>

                <Reveal delay={0.1}>
                  <ul className="mt-10 divide-y divide-plum-900/10 border-y border-plum-900/10">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-4 py-4 text-plum-800">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lavender-100 text-lavender-600">
                          <Check className="size-3.5" strokeWidth={2} aria-hidden />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.15} className="mt-8 rounded-2xl bg-lavender-50 p-5">
                  <p className="flex items-start gap-3 text-sm leading-relaxed text-plum-700">
                    <Info className="mt-0.5 size-4 shrink-0 text-lavender-500" strokeWidth={1.6} aria-hidden />
                    <span>
                      <strong className="font-semibold">{t.pricing}:</strong> {dict.common.contactForDetails}.
                      {note && <span className="mt-1 block">{note}</span>}
                    </span>
                  </p>
                </Reveal>

                <Reveal delay={0.2} className="mt-10">
                  <ButtonLink href={href(locale, `/contact?service=${enquiryService[key]}#enquire`)}>
                    {t.enquire}
                  </ButtonLink>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
