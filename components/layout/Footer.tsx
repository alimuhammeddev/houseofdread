import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { mapsLink, site, whatsappLink } from "@/lib/site";
import { studio } from "@/lib/images";
import { Wordmark } from "@/components/ui/Wordmark";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Body Piercing", href: "/piercing" },
      { label: "Piercing Price List", href: "/piercing/prices" },
      { label: "Dreadlocks & Extensions", href: "/dreadlocks" },
      { label: "Dreadlocks Price List", href: "/dreadlocks/prices" },
    ],
  },
  {
    title: "Portfolio",
    links: [
      { label: "Full Gallery", href: "/gallery" },
      { label: "Dreadlocks", href: "/gallery/dreadlocks" },
      { label: "Body Piercing", href: "/gallery/body-piercing" },
      { label: "Small Tattoos", href: "/gallery/small-tattoos" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About", href: "/about" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact & Booking", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-espresso-deep text-bone-200/75">
      {/* Oversized outline wordmark as a backdrop */}
      <p
        aria-hidden
        className="text-outline pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 font-display text-[22vw] leading-none font-semibold whitespace-nowrap text-bone-100/6 select-none"
      >
        Needles &amp; Dreads
      </p>

      <div className="shell relative pt-24 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-5">
              <Image src={studio.emblem.src} alt={studio.emblem.alt} width={72} height={72} unoptimized className="size-18 rounded-full" />
              <Wordmark className="text-bone-50" />
            </div>
            <p className="mt-7 leading-relaxed">
              A piercing studio, tattoo and dreadlocks service in Peterborough. Professional body piercing,
              microdermal implants and small tattoos at House of Needles — natural and synthetic dreadlocks,
              extensions, maintenance and restyling at House of Dreads.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {[
                { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-bone-100/15 text-bone-100 transition-colors duration-300 hover:border-bronze-300 hover:bg-bronze-300 hover:text-ink-950"
                >
                  <Icon className="size-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1.5fr]">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="font-mono text-[0.66rem] font-medium tracking-[0.26em] text-bronze-300 uppercase">{col.title}</h2>
                <ul className="mt-5 space-y-3 text-[0.92rem]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-line pb-0.5 transition-colors hover:text-bone-50">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h2 className="font-mono text-[0.66rem] font-medium tracking-[0.26em] text-bronze-300 uppercase">Visit</h2>
              <ul className="mt-5 space-y-4 text-[0.92rem]">
                <li>
                  <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-bone-50">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
                    <span>
                      {site.address.venue}, {site.address.floor}
                      <br />
                      {site.address.street}, {site.address.city} {site.address.postcode}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref} className="flex gap-2.5 hover:text-bone-50">
                    <Phone className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Clock className="mt-0.5 size-4 shrink-0 text-bronze-300" strokeWidth={1.6} aria-hidden />
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                    {site.hours.map((h) => (
                      <div key={h.day} className="contents">
                        <dt>{h.short}</dt>
                        <dd className="whitespace-nowrap text-bone-100/90">
                          {h.open.replace(":00", "")} – {h.close.replace(":00", "")}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-bone-100/10 pt-8 text-xs text-ash-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p className="flex gap-6">
            <Link href="/privacy" className="hover:text-bone-50">Privacy Policy</Link>
            <span>Piercing · Tattoos · Dreadlocks — Peterborough</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
