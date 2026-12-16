import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact & Book an Appointment",
  description:
    "Book a piercing, small tattoo or dreadlock appointment in Peterborough. 2nd floor, Broadway Beauty Clinic, 37 Broadway, PE1 1SQ. Call 07565 844 886.",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact & Booking"
        title={<>Let&rsquo;s Create <span className="font-normal text-bronze-300 italic">Something Personal.</span></>}
        lead="Tell us what you're planning — a piercing, a small tattoo or a dreadlock style — and we'll find the best day and time for you."
        crumbs={[{ label: "Contact" }]}
      />
      <ContactSection heading={false} />
    </>
  );
}
