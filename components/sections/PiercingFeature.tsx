import { Gem, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { photos } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const icons = [Sparkles, RefreshCw, Gem, ShieldCheck];

export async function PiercingFeature() {
  const { locale, dict } = await getDictionary();
  const t = dict.piercing;

  return (
    <section id="piercing" aria-labelledby="piercing-title" className="relative overflow-hidden bg-plum-900 py-24 text-ivory lg:py-36">

      <div className="container-lux relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Image collage */}
        <div className="relative order-2 lg:order-1 lg:col-span-6">
          <div className="relative mx-auto grid max-w-xl grid-cols-5 gap-4">
            <ImageReveal className="col-span-3 aspect-[3/4] overflow-hidden rounded-t-full">
              <Photo
                src={photos.fineJewellery}
                alt={t.imageAlt}
                sizes="(min-width: 1024px) 28vw, 55vw"
                className="h-full w-full"
              />
            </ImageReveal>
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <ImageReveal delay={0.15} className="aspect-square overflow-hidden rounded-full">
                <Photo src={photos.studEarrings} alt={t.detailAlt} sizes="20vw" className="h-full w-full" />
              </ImageReveal>
              <ImageReveal delay={0.3} className="aspect-[3/4] overflow-hidden rounded-b-full">
                <Photo
                  src={photos.twistHoops}
                  alt={dict.gallery.captions.twistHoops}
                  sizes="20vw"
                  className="h-full w-full"
                />
              </ImageReveal>
            </div>
          </div>
          <div aria-hidden className="absolute -bottom-6 left-4 hidden font-serif text-[7rem] leading-none text-ivory/[0.07] italic sm:block">
            Ti
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} tone="light" id="piercing-title" />

          <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {t.highlights.map((item, i) => {
              const Icon = icons[i];
              return (
                <Reveal as="li" key={item.title} delay={0.1 + i * 0.08} className="group">
                  <span className="flex size-11 items-center justify-center rounded-full border border-lavender-300/40 text-lavender-200 transition-colors duration-500 group-hover:border-lavender-200 group-hover:bg-lavender-200 group-hover:text-plum-900">
                    <Icon className="size-[1.15rem]" strokeWidth={1.4} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-2xl text-ivory">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-lavender-100/70">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={0.3} className="mt-12">
            <ButtonLink href={href(locale, "/contact?service=piercing#enquire")} variant="light">
              {t.cta}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
