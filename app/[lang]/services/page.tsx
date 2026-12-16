import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetails } from "@/components/sections/ServiceDetails";
import { OffersGrid } from "@/components/sections/OffersGrid";
import { WhyUs } from "@/components/sections/WhyUs";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const m = dict.meta.pages.services;
  return pageMetadata({ locale, path: "/services", title: m.title, description: m.description });
}

export default async function ServicesPage() {
  const { dict } = await getDictionary();
  const t = dict.services.page;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} text={t.text} />
      <ServiceDetails />
      <WhyUs />
      <OffersGrid />
    </>
  );
}
