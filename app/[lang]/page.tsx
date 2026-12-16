import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { GallerySection } from "@/components/sections/GallerySection";
import { PiercingFeature } from "@/components/sections/PiercingFeature";
import { AboutSection } from "@/components/sections/AboutSection";
import { OffersBanner } from "@/components/sections/OffersBanner";
import { SocialProof } from "@/components/sections/SocialProof";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const { locale, dict } = await getDictionary();

  return (
    <>
      <Hero locale={locale} t={dict.hero} />
      <Marquee items={dict.marquee} />
      <ServicesSection />
      <WhyUs />
      <GallerySection />
      <PiercingFeature />
      <AboutSection />
      <OffersBanner />
      <SocialProof />
      <ContactSection />
    </>
  );
}
