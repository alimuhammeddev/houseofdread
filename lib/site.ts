/**
 * Verified business details. Anything set to `null` is still awaiting confirmation
 * from the clinic and is intentionally kept out of the public layout and structured data.
 * Update these values when the owner confirms them.
 */
export const site = {
  name: "Broadway Beauty Clinic",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "broadwaybeautyclinic@gmail.com",
  address: {
    street: "37 Broadway, 2nd Floor",
    streetShort: "37 Broadway",
    floor: "2nd Floor",
    city: "Peterborough",
    postcode: "PE1 1SQ",
    country: "GB",
    countryName: "United Kingdom",
  },
  geo: { lat: 52.57695, lng: -0.24019 },
  facebook: "https://www.facebook.com/profile.php?id=61581698528325",
  facebookReviews: "https://www.facebook.com/profile.php?id=61581698528325&sk=reviews",
  messenger: "https://m.me/61581698528325",
  languages: ["English", "Polish"],

  // Awaiting confirmation — do not invent.
  phone: null as string | null,
  whatsapp: null as string | null,
  openingHours: null as string | null,
} as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;
export const mapsEmbed = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`;
