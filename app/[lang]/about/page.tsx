import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { TeamPlaceholder } from "@/components/sections/TeamPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const m = dict.meta.pages.about;
  return pageMetadata({ locale, path: "/about", title: m.title, description: m.description });
}

export default async function AboutPage() {
  const { locale, dict } = await getDictionary();
  const t = dict.about;
  return (
    <>
      <PageHero eyebrow={t.page.eyebrow} title={t.page.title} text={t.page.text} />
      <AboutSection showCta={false} />
      <WhyUs />
      <TeamPlaceholder />
      <section aria-labelledby="visit-title" className="py-24 text-center lg:py-32">
        <Reveal className="container-lux">
          <h2 id="visit-title" className="text-5xl sm:text-6xl">
            {t.visit.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-plum-600">{t.visit.text}</p>
          <ButtonLink href={href(locale, "/contact")} className="mt-10">
            {t.visit.cta}
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
