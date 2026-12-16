import { Gem, Heart, Snowflake } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const icons = [Snowflake, Gem, Heart];
const tints = ["bg-lavender-50", "bg-blush-50", "bg-champagne-100/60"];

/** Sample offer cards — every card is labelled as a sample with details to be confirmed. */
export async function OffersGrid() {
  const { locale, dict } = await getDictionary();
  const t = dict.offers;

  return (
    <section id="offers" aria-labelledby="offers-grid-title" className="border-t border-plum-900/10 py-24 lg:py-36">
      <div className="container-lux">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.page.text} id="offers-grid-title" />
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {t.page.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                as="li"
                key={card.title}
                delay={i * 0.1}
                className={`group relative flex flex-col rounded-[2rem] border border-dashed border-plum-900/20 p-8 transition-transform duration-700 ease-lux hover:-translate-y-1 ${tints[i]}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-14 items-center justify-center rounded-full bg-ivory text-lavender-600">
                    <Icon className="size-6" strokeWidth={1.3} aria-hidden />
                  </span>
                  <span className="rounded-full bg-plum-900 px-3 py-1 text-[0.6rem] font-semibold tracking-[0.22em] text-ivory uppercase">
                    {t.sampleLabel}
                  </span>
                </div>
                <h3 className="mt-10 text-3xl">{card.title}</h3>
                <p className="mt-3 leading-relaxed text-plum-600">{card.text}</p>
                <p className="mt-8 border-t border-plum-900/10 pt-4 text-xs tracking-[0.14em] text-plum-500 uppercase">
                  {t.page.tbc}
                </p>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm text-plum-500">{t.disclaimer}</p>
          <ButtonLink href={href(locale, "/contact?service=offers#enquire")}>{t.page.cta}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
