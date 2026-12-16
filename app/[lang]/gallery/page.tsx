import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { GallerySection } from "@/components/sections/GallerySection";
import { SocialProof } from "@/components/sections/SocialProof";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  const m = dict.meta.pages.gallery;
  return pageMetadata({ locale, path: "/gallery", title: m.title, description: m.description });
}

export default async function GalleryPage() {
  const { dict } = await getDictionary();
  const t = dict.gallery.page;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} text={t.text} />
      <GallerySection variant="full" />
      <SocialProof />
    </>
  );
}
