import { Gift } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { photos } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Seasonal promotion banner. Content is a clearly labelled SAMPLE — swap the copy
 * in the dictionaries when the clinic announces a real offer.
 */
export async function OffersBanner() {
  const { locale, dict } = await getDictionary();
  const t = dict.offers;

  return (
    <section aria-labelledby="offers-title" className="py-12 lg:py-20">
      <div className="container-lux">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-blush-100">
          <div className="absolute inset-0">
            <Photo src={photos.blushBokeh} alt="" sizes="100vw" className="h-full w-full" imgClassName="opacity-70" />
            <div className="absolute inset-0 bg-linear-to-r from-blush-50 via-blush-50/85 to-blush-50/10" />
          </div>

          <div className="relative grid gap-10 px-7 py-14 sm:px-12 lg:grid-cols-12 lg:items-center lg:px-16 lg:py-20">
            <div className="lg:col-span-7">
              <p className="eyebrow">{t.eyebrow}</p>
              <h2 id="offers-title" className="mt-5 text-[2.5rem] leading-[1.02] sm:text-6xl">
                {t.title}
              </h2>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative rounded-3xl border border-dashed border-plum-900/25 bg-ivory/90 p-7 sm:p-8">
                <span className="absolute -top-3.5 left-7 inline-flex items-center gap-2 rounded-full bg-plum-900 px-3.5 py-1.5 text-[0.62rem] font-semibold tracking-[0.22em] text-ivory uppercase">
                  <Gift className="size-3.5" strokeWidth={1.6} aria-hidden />
                  {t.sampleLabel}
                </span>
                <h3 className="mt-2 text-3xl italic">{t.offerTitle}</h3>
                <p className="mt-3 leading-relaxed text-plum-600">{t.offerText}</p>
                <p className="mt-5 border-t border-plum-900/10 pt-4 text-xs leading-relaxed text-plum-500">
                  {t.disclaimer}
                </p>
                <ButtonLink href={href(locale, "/services#offers")} className="mt-7">
                  {t.cta}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
