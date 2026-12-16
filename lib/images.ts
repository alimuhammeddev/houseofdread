/**
 * Illustrative stock photography from Unsplash (free to use under the Unsplash License).
 * These are NOT photos of the clinic, its work or its clients. Replace with the clinic's
 * own photography when available — keep the keys and only change the `src`.
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  lavenderGlitter: unsplash("1607779097040-26e80aa78e66"),
  pinkAlmond: unsplash("1612887390768-fb02affea7a6"),
  pastelPink: unsplash("1604902396830-aca29e19b067"),
  nudeNails: unsplash("1610992015732-2449b76344bc"),
  darkNailArt: unsplash("1604654894610-df63bc536371"),
  colourNailArt: unsplash("1571290274554-6a2eaa771e5f"),
  loveNails: unsplash("1519014816548-bf5fe059798b"),
  manicureMarble: unsplash("1599206676335-193c82b13c9e"),
  manicureInProgress: unsplash("1632345031435-8727f6897d53"),
  pedicure: unsplash("1519415510236-718bdfcd89c8"),
  spaFlatlay: unsplash("1590439471364-192aa70c0b53"),
  goldHuggies: unsplash("1617038220319-276d3cfab638"),
  twistHoops: unsplash("1617038260897-41a1f14a8ca0"),
  studEarrings: unsplash("1588444650733-d0767b753fc8"),
  heartEarrings: unsplash("1630019852942-f89202989a59"),
  fineJewellery: unsplash("1633934542430-0905ccb5f050"),
  handsRings: unsplash("1596944924616-7b38e7cfac36"),
  blushBokeh: unsplash("1519751138087-5bf79df62d5b"),
} as const;

export type PhotoKey = keyof typeof photos;

export type GalleryCategory = "nails" | "jewellery" | "care";

export type GalleryItem = {
  key: PhotoKey;
  category: GalleryCategory;
  /** Width / height ratio used to reserve space in the masonry grid. */
  ratio: number;
};

export const galleryItems: GalleryItem[] = [
  { key: "lavenderGlitter", category: "nails", ratio: 4 / 5 },
  { key: "goldHuggies", category: "jewellery", ratio: 1 },
  { key: "pinkAlmond", category: "nails", ratio: 3 / 4 },
  { key: "darkNailArt", category: "nails", ratio: 4 / 5 },
  { key: "fineJewellery", category: "jewellery", ratio: 3 / 4 },
  { key: "pastelPink", category: "nails", ratio: 1 },
  { key: "pedicure", category: "care", ratio: 4 / 3 },
  { key: "heartEarrings", category: "jewellery", ratio: 4 / 5 },
  { key: "colourNailArt", category: "nails", ratio: 3 / 4 },
  { key: "nudeNails", category: "nails", ratio: 4 / 3 },
  { key: "studEarrings", category: "jewellery", ratio: 4 / 3 },
  { key: "manicureInProgress", category: "care", ratio: 4 / 5 },
  { key: "twistHoops", category: "jewellery", ratio: 1 },
  { key: "loveNails", category: "nails", ratio: 4 / 5 },
  { key: "handsRings", category: "jewellery", ratio: 3 / 4 },
  { key: "spaFlatlay", category: "care", ratio: 1 },
];

/** Curated subset for the home page preview. */
export const featuredGallery: PhotoKey[] = [
  "lavenderGlitter",
  "goldHuggies",
  "pinkAlmond",
  "darkNailArt",
  "fineJewellery",
  "pastelPink",
  "heartEarrings",
  "colourNailArt",
];
