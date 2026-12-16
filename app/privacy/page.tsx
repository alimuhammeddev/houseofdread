import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ProposalNote } from "@/components/ui/ProposalNote";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: `How ${site.name} handles the details you share when you get in touch.`,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero label="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy Policy" }]} />
      <section className="bg-bone-100 py-20 text-ink-800 sm:py-28">
        <div className="shell max-w-3xl space-y-8 text-lg leading-relaxed">
          <ProposalNote tone="light">
            Template wording for the proposal. Please have this reviewed and completed by the business owner before launch.
          </ProposalNote>
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink-950">What this website collects</h2>
            <p className="mt-3">
              This website does not store the details you type into the appointment enquiry form. The form only prepares a
              message on your own device. Nothing is sent until you choose to send it by WhatsApp or text message, or copy
              it yourself.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink-950">When you contact the studio</h2>
            <p className="mt-3">
              If you message or call the studio, your name, contact details and enquiry are used only to respond to you and to
              arrange your appointment. They are not shared with anyone else for marketing.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink-950">Third-party services</h2>
            <p className="mt-3">
              The contact page shows an embedded Google Map, and links open WhatsApp, Instagram and Facebook. Those services
              have their own privacy policies and may set cookies when you use them.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink-950">Your rights</h2>
            <p className="mt-3">
              You can ask what information the studio holds about you, or ask for it to be corrected or deleted, by calling{" "}
              <a href={site.phoneHref} className="link-line text-clay-500">{site.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
