/**
 * Business facts taken from the studio's original website (dorissdevalnor.wixsite.com/houseofdnn).
 * Keep this file as the single source of truth: nothing here should be invented.
 */
export const site = {
  name: "House of Needles / House of Dreads",
  shortName: "House of Needles",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  practitioner: "Dorota",

  phoneDisplay: "07565 844 886",
  phoneHref: "tel:+447565844886",
  whatsappNumber: "447565844886",
  smsHref: "sms:+447565844886",

  address: {
    venue: "Broadway Beauty Clinic",
    street: "37 Broadway",
    floor: "2nd Floor",
    city: "Peterborough",
    postcode: "PE1 1SQ",
    country: "GB",
    countryName: "United Kingdom",
  },
  geo: { lat: 52.57695, lng: -0.24019 },

  instagram: "https://www.instagram.com/houseofdreadsandneedlesstudio/",
  facebook: "https://www.facebook.com/profile.php?id=100089936652728",

  /** Only the days published on the original site. Other days are not listed — do not invent them. */
  hours: [
    { day: "Monday", short: "Mon", open: "9:00 AM", close: "8:00 PM", schema: "Monday", opens: "09:00", closes: "20:00" },
    { day: "Wednesday", short: "Wed", open: "9:00 AM", close: "8:00 PM", schema: "Wednesday", opens: "09:00", closes: "20:00" },
    { day: "Friday", short: "Fri", open: "9:00 AM", close: "7:30 PM", schema: "Friday", opens: "09:00", closes: "19:30" },
    { day: "Saturday", short: "Sat", open: "9:00 AM", close: "2:00 PM", schema: "Saturday", opens: "09:00", closes: "14:00" },
  ],

  copyrightYear: 2026,

  /**
   * Shows the dashed "proposal note" boxes that flag content needing the owner's confirmation
   * (VNS session, aftercare and age-policy wording). Set to false once reviewed.
   */
  showProposalNotes: true,
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const mapQuery = encodeURIComponent("37 Broadway, Peterborough PE1 1SQ, United Kingdom");
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapsEmbed = `https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Piercing", href: "/piercing" },
  { label: "Dreadlocks", href: "/dreadlocks" },
  { label: "Small Tattoos", href: "/gallery/small-tattoos" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

export const bookHref = "/contact#enquire";
