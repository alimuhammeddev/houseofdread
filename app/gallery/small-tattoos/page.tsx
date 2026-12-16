import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { byId, tattoos } from "@/lib/images";
import { services } from "@/lib/content";
import { PortfolioPage } from "@/components/sections/PortfolioPage";

export const metadata: Metadata = pageMetadata({
  path: "/gallery/small-tattoos",
  title: "Small Tattoos Portfolio",
  description:
    "Small tattoos in Peterborough by House of Needles: fine-line, script, floral and blackwork designs, simple personalised tattoos and tattoo + piercing combinations.",
  keywords: ["fine line tattoo Peterborough", "small tattoo artist Peterborough"],
  image: byId("tattoos-05").src,
});

const tattooService = services.find((s) => s.key === "tattoos")!;

export default function TattooPortfolioPage() {
  return (
    <PortfolioPage
      path="/gallery/small-tattoos"
      label="House of Needles · Small Tattoos"
      title={<>Small <span className="font-normal text-bronze-300 italic">Tattoos.</span></>}
      lead={`${tattooService.description} Happy to tattoo a simple, beautiful design of your choice, wherever you want it.`}
      heroImage={byId("tattoos-05")}
      heroPosition="50% 45%"
      crumb="Small Tattoos"
      images={tattoos}
      includes={tattooService.includes}
      primary={{ href: "/contact?service=small-tattoo#enquire", label: "Enquire About a Tattoo" }}
      secondary={{ href: "/contact?service=tattoo-piercing#enquire", label: "Tattoo + Piercing" }}
      ctaImage={byId("tattoos-13")}
      ctaTitle={<>Bring us <span className="font-normal italic">your idea.</span></>}
    />
  );
}
