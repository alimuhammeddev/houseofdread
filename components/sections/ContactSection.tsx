import { Clock, Mail, MapPin, Navigation } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { mapsEmbed, mapsLink, site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MessengerIcon } from "@/components/ui/BrandIcons";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";

export async function ContactSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const { dict } = await getDictionary();
  const t = dict.contact;

  const row = "flex gap-5 border-b border-plum-900/10 py-6";
  const icon = "flex size-11 shrink-0 items-center justify-center rounded-full bg-lavender-100 text-lavender-600";
  const small = "text-[0.65rem] font-semibold tracking-[0.26em] text-lavender-600 uppercase";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 lg:py-36">
      <div className="container-lux">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} as={headingAs} id="contact-title" />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Details + map */}
          <div className="lg:col-span-5">
            <Reveal>
              <address className="not-italic">
                <div className={`${row} pt-0`}>
                  <span className={icon}>
                    <MapPin className="size-5" strokeWidth={1.4} aria-hidden />
                  </span>
                  <div>
                    <p className={small}>{t.visit}</p>
                    <p className="mt-2 font-serif text-2xl leading-snug text-plum-900">{site.name}</p>
                    <p className="text-plum-600">
                      {site.address.street}, {site.address.city}, {site.address.postcode}
                    </p>
                  </div>
                </div>
                <div className={row}>
                  <span className={icon}>
                    <Mail className="size-5" strokeWidth={1.4} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className={small}>{t.email}</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline mt-2 inline-block font-serif text-xl break-all text-plum-900 sm:text-2xl"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
                <div className={row}>
                  <span className={icon}>
                    <MessengerIcon className="size-5" />
                  </span>
                  <div>
                    <p className={small}>{t.messenger}</p>
                    <a
                      href={site.messenger}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-2.5 rounded-full bg-[#0A7CFF] px-5 py-2.5 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <MessengerIcon className="size-4" />
                      {t.messengerCta}
                      <span className="sr-only">{dict.common.opensInNewTab}</span>
                    </a>
                  </div>
                </div>
              </address>

              <div className={row}>
                <span className={icon}>
                  <Navigation className="size-5" strokeWidth={1.4} aria-hidden />
                </span>
                <div>
                  <p className={small}>{t.directionsTitle}</p>
                  <p className="mt-2 leading-relaxed text-plum-700">{t.directions}</p>
                </div>
              </div>

              <div className="flex gap-5 py-6">
                <span className={`${icon} bg-champagne-100 text-champagne-500`}>
                  <Clock className="size-5" strokeWidth={1.4} aria-hidden />
                </span>
                <div>
                  <p className={small}>{t.pending.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-plum-500 italic">{t.pending.text}</p>
                </div>
              </div>
            </Reveal>

            {/* Not animated or filtered; see MapEmbed for why it loads only once sized. */}
            <div className="mt-4">
              <MapEmbed src={mapsEmbed} title={t.mapTitle} />
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-plum-900/15 bg-ivory px-4 py-2.5 text-[0.7rem] font-semibold tracking-[0.14em] text-plum-900 uppercase transition-colors hover:border-plum-900 hover:bg-plum-900 hover:text-ivory"
              >
                <MapPin className="size-3.5" strokeWidth={1.8} aria-hidden />
                {t.openMaps}
                <span className="sr-only">{dict.common.opensInNewTab}</span>
              </a>
            </div>
          </div>

          {/* Enquiry form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              id="enquire"
              className="relative rounded-[2rem] border border-plum-900/10 bg-porcelain p-7 sm:p-12"
            >
              <h3 className="text-4xl">{dict.form.title}</h3>
              <p className="mt-3 mb-10 max-w-lg text-plum-600">{dict.form.intro}</p>
              <ContactForm t={dict.form} email={site.email} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
