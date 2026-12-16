import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { byId, dreadlocks } from "@/lib/images";
import { PortfolioPage } from "@/components/sections/PortfolioPage";

export const metadata: Metadata = pageMetadata({
  path: "/gallery/dreadlocks",
  title: "Dreadlocks Portfolio",
  description:
    "Dreadlocks portfolio from House of Dreads, Peterborough: natural and synthetic dreadlocks, colourful extensions, maintenance and restyling.",
  keywords: ["dreadlocks portfolio Peterborough"],
  image: byId("dreadlocks-22").src,
});

export default function DreadlocksPortfolioPage() {
  return (
    <PortfolioPage
      path="/gallery/dreadlocks"
      label="House of Dreads · Portfolio"
      title={<>Dread<span className="font-normal text-bronze-300 italic">locks.</span></>}
      lead="Natural and synthetic dreadlocks, colour-matched and colourful extensions, long sets and fresh starts — locked by hand, comb and crochet hook."
      heroImage={byId("dreadlocks-22")}
      heroPosition="50% 30%"
      crumb="Dreadlocks"
      images={dreadlocks}
      includes={["Natural dreadlocks", "Synthetic dreadlocks", "Extensions", "Maintenance", "Repairs", "Restyling"]}
      primary={{ href: "/contact?service=natural-dreads#enquire", label: "Book a Consultation" }}
      secondary={{ href: "/dreadlocks/prices", label: "Dreadlock Prices" }}
      ctaImage={byId("dreadlocks-20")}
      ctaTitle={<>Start your <span className="font-normal italic">dreadlock journey.</span></>}
    />
  );
}
