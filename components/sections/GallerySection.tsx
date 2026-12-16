import { getDictionary } from "@/lib/i18n/get-dictionary";
import { href } from "@/lib/i18n/config";
import { featuredGallery, galleryItems, photos } from "@/lib/images";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryGrid, type GalleryEntry } from "./GalleryGrid";

/** Home-page preview (featured subset) or the full filterable gallery. */
export async function GallerySection({ variant = "preview" }: { variant?: "preview" | "full" }) {
  const { locale, dict } = await getDictionary();
  const t = dict.gallery;

  const source =
    variant === "preview"
      ? featuredGallery.map((key) => galleryItems.find((g) => g.key === key)!)
      : galleryItems;

  const entries: GalleryEntry[] = source.map((g) => ({
    key: g.key,
    src: photos[g.key],
    caption: t.captions[g.key],
    category: g.category,
    ratio: g.ratio,
  }));

  const labels = { filterLabel: t.filterLabel, filters: t.filters, open: t.open, lightbox: t.lightbox };

  return (
    <section
      id="gallery"
      aria-labelledby={variant === "preview" ? "gallery-title" : undefined}
      aria-label={variant === "full" ? t.page.title : undefined}
      className={variant === "preview" ? "py-24 lg:py-36" : "pb-24 lg:pb-36"}
    >
      <div className="container-lux">
        {variant === "preview" && (
          <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} align="center" id="gallery-title" className="mb-16" />
        )}

        <GalleryGrid items={entries} labels={labels} filters={variant === "full"} columns={variant} />

        <Reveal className="mt-14 flex flex-col items-center gap-6 text-center">
          <p className="max-w-md text-xs leading-relaxed text-plum-500">{t.note}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={site.facebook} external ariaLabel={`${t.follow} ${dict.common.opensInNewTab}`}>
              {t.follow}
            </ButtonLink>
            {variant === "preview" && (
              <ButtonLink href={href(locale, "/gallery")} variant="outline">
                {t.viewAll}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
