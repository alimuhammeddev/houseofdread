import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { mapsEmbed, mapsLink, site, whatsappLink } from "@/lib/site";
import { studio } from "@/lib/images";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { EnquiryForm } from "./EnquiryForm";
import { MapEmbed } from "./MapEmbed";

export function OpeningHours({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <dl className="divide-y divide-bone-100/10">
        {site.hours.map((h) => (
          <div key={h.day} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-bone-100">{h.day}</dt>
            <dd className="font-mono text-sm tracking-wide text-bronze-200">
              {h.open} – {h.close}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm leading-relaxed text-ash-300">
        Appointments for piercings, tattoos and dreadlocks are available on the days above. Please book ahead so the best time
        can be arranged for you.
      </p>
    </div>
  );
}

/** Contact details, opening hours, enquiry form and map. */
export function ContactSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contact" className="grain bg-ink-900 py-24 sm:py-32">
      <div className="shell">
        {heading && (
          <Reveal className="max-w-3xl">
            <p className="label text-bronze-300">Contact & Booking</p>
            <h2 className="display-lg mt-6 text-bone-50">
              Let&rsquo;s Create <span className="font-normal text-bronze-300 italic">Something Personal.</span>
            </h2>
          </Reveal>
        )}

        <div className={`grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 ${heading ? "mt-16" : ""}`}>
          <div>
            <Reveal>
              <h3 className="font-mono text-[0.66rem] tracking-[0.26em] text-bronze-300 uppercase">The Studio</h3>
              <p className="mt-4 font-display text-3xl font-semibold text-bone-50">{site.name}</p>

              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="group mt-6 flex gap-3 text-bone-200/80 hover:text-bone-50">
                <MapPin className="mt-1 size-5 shrink-0 text-bronze-300" strokeWidth={1.5} aria-hidden />
                <address className="not-italic leading-relaxed">
                  Inside <strong className="font-semibold text-bone-50">{site.address.venue}</strong>
                  <br />
                  <span className="text-bronze-200">{site.address.street}, {site.address.floor}</span>
                  <br />
                  {site.address.city}, {site.address.postcode}
                  <br />
                  {site.address.countryName}
                  <span className="mt-2 flex items-center gap-1 font-mono text-[0.66rem] tracking-[0.2em] text-bronze-300 uppercase">
                    Get directions <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" aria-hidden />
                  </span>
                </address>
              </a>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.phoneHref}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-bone-50 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-ink-950"
                >
                  <span aria-hidden className="absolute inset-0 translate-x-[-101%] rounded-full bg-bronze-300 transition-transform duration-500 ease-lux group-hover:translate-x-0" />
                  <Phone className="relative size-4" strokeWidth={1.6} aria-hidden />
                  <span className="relative">Call {site.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappLink("Hello! I'd like to ask about an appointment.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-bone-100/25 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-bone-50 transition-colors hover:border-bone-50"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm text-bone-200/70">
                <span>Follow the work:</span>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-bronze-300">
                  <InstagramIcon className="size-5" />
                </a>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-bronze-300">
                  <FacebookIcon className="size-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h3 className="font-mono text-[0.66rem] tracking-[0.26em] text-bronze-300 uppercase">Opening Hours</h3>
              <OpeningHours className="mt-3" />
            </Reveal>

            <Reveal delay={0.15} className="mt-12 grid grid-cols-[7rem_1fr] items-center gap-5 rounded-2xl border border-bone-100/10 p-4">
              <Photo image={studio.reception} sizes="112px" className="aspect-square rounded-xl" />
              <p className="text-sm leading-relaxed text-bone-200/75">
                <span className="font-semibold text-bone-50">Finding us:</span> the studio is on the 2nd floor inside
                Broadway Beauty Clinic, 37 Broadway.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} id="enquire" className="scroll-mt-28">
            <EnquiryForm />
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <MapEmbed src={mapsEmbed} title="Map showing 37 Broadway, Peterborough PE1 1SQ" />
        </Reveal>
      </div>
    </section>
  );
}
