import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { photos } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export async function AboutSection({ showCta = true }: { showCta?: boolean }) {
  const { locale, dict } = await getDictionary();
  const t = dict.about;

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 lg:py-36">
      <div className="container-lux grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[3rem] rounded-tl-[12rem] sm:rounded-tl-[16rem]">
            <Photo
              src={photos.manicureInProgress}
              alt={t.imageAlt}
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="h-full w-full"
            />
          </ImageReveal>
          <Reveal
            delay={0.3}
            className="absolute -right-2 -bottom-8 max-w-[15rem] rounded-3xl border border-plum-900/10 bg-ivory p-6 sm:-right-8"
          >
            <p className="font-serif text-2xl leading-snug text-plum-900 italic">&ldquo;{dict.hero.label}&rdquo;</p>
            <p className="mt-3 text-[0.65rem] font-semibold tracking-[0.28em] text-lavender-600 uppercase">
              Broadway Beauty Clinic
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} id="about-title" />
          {t.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className={`mt-6 text-lg leading-relaxed text-plum-600 ${i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-lavender-500" : ""}`}>
                {p}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {t.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-lavender-300 bg-lavender-50 px-4 py-2 text-[0.8rem] text-plum-800 transition-colors duration-300 hover:bg-lavender-200"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
          {showCta && (
            <Reveal delay={0.3} className="mt-12">
              <ButtonLink href={href(locale, "/about")} variant="ghost">
                {t.cta}
              </ButtonLink>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
