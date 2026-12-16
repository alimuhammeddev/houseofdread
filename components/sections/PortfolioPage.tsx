import { Check } from "lucide-react";
import type { GalleryImage, StudioImage } from "@/lib/images";
import { PageHero } from "./PageHero";
import { Gallery, PortfolioLinks } from "./Gallery";
import { CtaBand } from "./CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  path: string;
  label: string;
  title: React.ReactNode;
  lead: string;
  heroImage: StudioImage;
  heroPosition?: string;
  crumb: string;
  images: GalleryImage[];
  includes?: readonly string[];
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  ctaImage: StudioImage;
  ctaTitle?: React.ReactNode;
};

/** Shared layout for the category portfolio pages. */
export function PortfolioPage({
  path,
  label,
  title,
  lead,
  heroImage,
  heroPosition,
  crumb,
  images,
  includes,
  primary,
  secondary,
  ctaImage,
  ctaTitle,
}: Props) {
  return (
    <>
      <PageHero
        label={label}
        title={title}
        lead={lead}
        image={heroImage}
        imagePosition={heroPosition}
        crumbs={[{ label: "Gallery", href: "/gallery" }, { label: crumb }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="outline-light">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </PageHero>

      <section className="bg-bone-100 py-16 sm:py-24">
        <div className="shell">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <PortfolioLinks current={path} />
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-ink-700 uppercase">{images.length} photographs</p>
          </div>

          {includes && (
            <Reveal as="div" className="mb-12">
              <ul className="flex flex-wrap gap-x-8 gap-y-3 border-y border-ink-950/12 py-5 text-ink-800">
                {includes.map((i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <Check className="size-4 text-bronze-600" strokeWidth={1.6} aria-hidden /> {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Gallery images={images} filters={false} tone="light" />
        </div>
      </section>

      <CtaBand image={ctaImage} title={ctaTitle} />
    </>
  );
}
