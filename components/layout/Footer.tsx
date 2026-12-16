import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { href } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { site } from "@/lib/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { FacebookIcon, MessengerIcon } from "@/components/ui/BrandIcons";
import { LanguageSwitcher } from "./LanguageSwitcher";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export async function Footer() {
  const { locale, dict } = await getDictionary();
  const { nav, footer, services } = dict;

  const explore = [
    { label: nav.home, path: "/" },
    { label: nav.services, path: "/services" },
    { label: nav.gallery, path: "/gallery" },
    { label: nav.about, path: "/about" },
    { label: nav.contact, path: "/contact" },
  ];
  const treatments = [
    { label: services.items.nails.title, path: "/services#nails" },
    { label: services.items.piercing.title, path: "/services#piercing" },
    { label: services.items.pedicure.title, path: "/services#pedicure" },
    { label: dict.offers.page.title, path: "/services#offers" },
  ];

  const heading = "mb-6 text-[0.68rem] font-semibold tracking-[0.3em] text-lavender-300 uppercase";
  const link = "link-underline text-sm text-ivory/75 transition-colors hover:text-ivory";

  return (
    <footer className="relative overflow-hidden bg-plum-900 text-ivory">
      <div className="container-lux relative pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={href(locale)} aria-label="Broadway Beauty Clinic">
              <Wordmark tone="light" />
            </Link>
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-ivory/65">{footer.description}</p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Facebook ${dict.common.opensInNewTab}`}
                className="flex size-11 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-ivory hover:bg-ivory hover:text-plum-900"
              >
                <FacebookIcon />
              </a>
              <a
                href={site.messenger}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Messenger ${dict.common.opensInNewTab}`}
                className="flex size-11 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-ivory hover:bg-ivory hover:text-plum-900"
              >
                <MessengerIcon />
              </a>
            </div>
          </div>

          <nav aria-label={footer.explore} className="lg:col-span-2">
            <h2 className={`font-sans ${heading}`}>{footer.explore}</h2>
            <ul className="space-y-3">
              {explore.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.treatments} className="lg:col-span-3">
            <h2 className={`font-sans ${heading}`}>{footer.treatments}</h2>
            <ul className="space-y-3">
              {treatments.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={`font-sans ${heading}`}>{footer.contact}</h2>
            <address className="space-y-4 text-sm not-italic text-ivory/75">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-lavender-300" strokeWidth={1.5} aria-hidden />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.postcode}
                </span>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-lavender-300" strokeWidth={1.5} aria-hidden />
                <a href={`mailto:${site.email}`} className={`${link} break-all`}>
                  {site.email}
                </a>
              </p>
            </address>
            <div className="mt-8">
              <p className={`font-sans ${heading} mb-3`}>{nav.language}</p>
              <LanguageSwitcher locale={locale} label={nav.language} tone="light" id="footer" />
            </div>
          </div>
        </div>

        <div className="mt-20 font-serif text-[15vw] leading-none tracking-[0.04em] text-ivory/[0.06] select-none lg:text-[11rem]" aria-hidden>
          Broadway
        </div>

        <div className="mt-6 flex flex-col gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/55 lg:flex-row lg:items-start lg:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. {footer.rights}
          </p>
          <p className="max-w-xl lg:text-center">{footer.demo}</p>
          <Link href={href(locale, "/privacy")} className="link-underline self-start hover:text-ivory">
            {footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
