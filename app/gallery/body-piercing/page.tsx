import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { byId, piercings } from "@/lib/images";
import { PortfolioPage } from "@/components/sections/PortfolioPage";

export const metadata: Metadata = pageMetadata({
  path: "/gallery/body-piercing",
  title: "Body Piercing Portfolio",
  description:
    "Body piercing portfolio from House of Needles, Peterborough: ear curation, septum, nostril, lip, tongue, navel, surface and microdermal piercings in titanium jewellery.",
  keywords: ["piercing portfolio Peterborough"],
  image: byId("piercing-14").src,
});

export default function PiercingPortfolioPage() {
  return (
    <PortfolioPage
      path="/gallery/body-piercing"
      label="House of Needles · Portfolio"
      title={<>Body <span className="font-normal text-bronze-300 italic">Piercing.</span></>}
      lead="Curated ears, facial piercings, navels, surface work and microdermals — performed with sterile single-use needles and finished in hypoallergenic titanium."
      heroImage={byId("piercing-14")}
      heroPosition="50% 35%"
      crumb="Body Piercing"
      images={piercings}
      includes={["Body piercing", "Microdermal implants", "Jewellery changes", "Titanium jewellery"]}
      primary={{ href: "/contact?service=body-piercing#enquire", label: "Book a Piercing" }}
      secondary={{ href: "/piercing/prices", label: "Piercing Prices" }}
      ctaImage={byId("piercing-03")}
      ctaTitle={<>Your next piercing <span className="font-normal italic">starts here.</span></>}
    />
  );
}
