import { Bell, Palette, Sparkles } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookIcon } from "@/components/ui/BrandIcons";

const icons = [Sparkles, Palette, Bell];

/**
 * Space reserved for future verified reviews. No testimonials are shown until
 * real ones exist — instead it invites visitors to follow and leave feedback.
 */
export async function SocialProof() {
  const { dict } = await getDictionary();
  const t = dict.social;

  return (
    <section aria-labelledby="social-title" className="py-24 lg:py-32">
      <div className="container-lux">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-plum-900/10 bg-porcelain px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-10 left-6 font-serif text-[16rem] leading-none text-lavender-100 select-none"
          >
            &ldquo;
          </span>

          <div className="relative grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} id="social-title" />
              <Reveal delay={0.15} className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href={site.facebook} external ariaLabel={`${t.follow} ${dict.common.opensInNewTab}`}>
                  {t.follow}
                </ButtonLink>
                <ButtonLink
                  href={site.facebookReviews}
                  external
                  variant="outline"
                  ariaLabel={`${t.review} ${dict.common.opensInNewTab}`}
                >
                  {t.review}
                </ButtonLink>
              </Reveal>
            </div>

            <ul className="grid gap-4 lg:col-span-5 lg:col-start-8">
              {t.tiles.map((tile, i) => {
                const Icon = icons[i];
                return (
                  <Reveal as="li" key={tile.title} delay={0.1 + i * 0.1}>
                    <a
                      href={site.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-5 rounded-2xl border border-plum-900/10 bg-ivory p-5 transition-all duration-500 ease-lux hover:-translate-y-0.5 hover:border-lavender-300"
                    >
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-lavender-100 text-lavender-600 transition-colors duration-500 group-hover:bg-lavender-500 group-hover:text-ivory">
                        <Icon className="size-5" strokeWidth={1.4} aria-hidden />
                      </span>
                      <span className="flex-1">
                        <span className="block font-serif text-xl text-plum-900">{tile.title}</span>
                        <span className="block text-sm text-plum-600">{tile.text}</span>
                      </span>
                      <FacebookIcon className="size-4 text-plum-500 transition-colors group-hover:text-[#1877F2]" />
                      <span className="sr-only">{dict.common.opensInNewTab}</span>
                    </a>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
