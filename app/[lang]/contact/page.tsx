import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const m = dict.meta.pages.contact;
  return pageMetadata({ locale, path: "/contact", title: m.title, description: m.description });
}

export default async function ContactPage() {
  const { dict } = await getDictionary();
  const t = dict.contact.page;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} text={t.text} />
      <div className="-mt-16 lg:-mt-24">
        <ContactSection />
      </div>
    </>
  );
}
