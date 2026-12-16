import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const m = dict.meta.pages.privacy;
  return pageMetadata({ locale, path: "/privacy", title: m.title, description: m.description });
}

export default async function PrivacyPage() {
  const { dict } = await getDictionary();
  const t = dict.privacy;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} />
      <div className="container-lux pb-24 lg:pb-36">
        <div className="max-w-3xl">
          <p className="rounded-2xl bg-champagne-100 px-5 py-4 text-sm text-plum-700">{t.draft}</p>
          {t.sections.map((s) => (
            <section key={s.title} className="mt-12">
              <h2 className="text-3xl">{s.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-plum-600">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
