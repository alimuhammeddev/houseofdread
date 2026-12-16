/**
 * The studio's own photographs, retrieved from the original Wix site and stored in /public/images.
 * Each file also has a 720px copy in a sibling `sm/` folder (see lib/image-loader.ts).
 * Width/height are the real pixel sizes of the large files, so layouts never distort or crop them.
 */

export type GalleryCategory = "dreadlocks" | "piercing" | "tattoos";

export type StudioImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type GalleryImage = StudioImage & { id: string; category: GalleryCategory };

const g = (category: GalleryCategory, n: number, width: number, height: number, alt: string): GalleryImage => {
  const id = `${category}-${String(n).padStart(2, "0")}`;
  return { id, category, src: `/images/${category}/${id}.jpg`, width, height, alt };
};

export const dreadlocks: GalleryImage[] = [
  g("dreadlocks", 1, 942, 1600, "Long white-blonde and grey dreadlocks, seen from behind"),
  g("dreadlocks", 2, 900, 1600, "Blonde dreadlocks with a braided side detail and shaved undercut"),
  g("dreadlocks", 3, 900, 1600, "Short dreadlocks on top with shaved sides, photographed outdoors"),
  g("dreadlocks", 4, 560, 1000, "Long brown dreadlocks reaching the waist, seen from behind"),
  g("dreadlocks", 5, 900, 1600, "Long natural brown dreadlocks against a brick wall"),
  g("dreadlocks", 6, 900, 1600, "Waist-length brown dreadlocks, three-quarter view"),
  g("dreadlocks", 7, 739, 1600, "Long ash-blonde dreadlocks in the studio, seen from behind"),
  g("dreadlocks", 8, 465, 827, "Honey-blonde dreadlocks with soft tapered ends"),
  g("dreadlocks", 9, 751, 1600, "Brown dreadlocks with bright yellow accent locks"),
  g("dreadlocks", 11, 348, 627, "Dark dreadlocks with blue and white accent locks"),
  g("dreadlocks", 12, 910, 1600, "Close view of dark dreadlocks with blue and white extensions"),
  g("dreadlocks", 13, 1200, 1600, "Long dreadlocks styled in a half-up bun in the studio"),
  g("dreadlocks", 14, 952, 1600, "Short natural dreadlocks, viewed from above"),
  g("dreadlocks", 15, 739, 1600, "Vivid red dreadlocks, side profile"),
  g("dreadlocks", 16, 1066, 1599, "Two clients with blonde dreadlocks, black and white portrait"),
  g("dreadlocks", 17, 1049, 1469, "Coral and lilac pastel dreadlocks"),
  g("dreadlocks", 18, 1279, 1600, "Black and white portrait of a client with long dreadlocks"),
  g("dreadlocks", 19, 693, 1024, "Shoulder-length brown dreadlocks, side profile"),
  g("dreadlocks", 20, 739, 1600, "Long sandy-blonde dreadlocks in the studio"),
  g("dreadlocks", 21, 739, 1600, "Copper and blue mixed-colour dreadlocks"),
  g("dreadlocks", 22, 490, 700, "Long red dreadlocks in profile against a painted mural"),
  g("dreadlocks", 23, 950, 1600, "Close-up portrait framed by blonde dreadlocks"),
  g("dreadlocks", 24, 1066, 1599, "Long platinum dreadlocks with purple accents, outdoors"),
  g("dreadlocks", 25, 500, 500, "Long black dreadlocks, side profile"),
];

export const piercings: GalleryImage[] = [
  g("piercing", 1, 1600, 1196, "Smiley piercing with a small bead"),
  g("piercing", 2, 1600, 1300, "Septum ring, close-up"),
  g("piercing", 3, 1392, 1600, "Nostril hoop paired with a septum ring"),
  g("piercing", 4, 1314, 1600, "Septum and smiley piercings, black and white"),
  g("piercing", 5, 1359, 1600, "Septum ring with spiked ends and nostril piercing"),
  g("piercing", 6, 1600, 931, "Lower-lip piercings in black jewellery"),
  g("piercing", 7, 1600, 968, "Lip and facial piercings, black and white"),
  g("piercing", 8, 1600, 1270, "Nostril chain jewellery linking two piercings"),
  g("piercing", 9, 1200, 1600, "Sternum surface piercing, black and white"),
  g("piercing", 10, 1154, 1592, "Dermal piercing framed by black lace, black and white"),
  g("piercing", 11, 979, 1600, "Helix piercing with a jewelled cluster, black and white"),
  g("piercing", 12, 996, 1600, "Helix ring with stacked lobe studs, black and white"),
  g("piercing", 13, 900, 1600, "Curated ear with several piercings, black and white"),
  g("piercing", 14, 939, 1600, "Helix cluster jewel with stacked lobe piercings"),
  g("piercing", 15, 1010, 1600, "Lobe piercing with an opal crescent-moon stud"),
  g("piercing", 16, 907, 1600, "Curated ear with helix and lobe piercings"),
  g("piercing", 17, 914, 1600, "Industrial (scaffold) piercing, black and white"),
  g("piercing", 18, 1151, 1600, "Microdermal piercings with jewelled tops"),
  g("piercing", 19, 937, 1600, "Navel piercing with a jewelled bar, black and white"),
  g("piercing", 20, 868, 1600, "Helix and conch piercings, black and white"),
  g("piercing", 21, 1086, 1600, "Septum horseshoe in black jewellery"),
  g("piercing", 22, 847, 1600, "Upper-ear piercing, black and white"),
  g("piercing", 23, 1440, 1439, "Two tongue piercings, black and white"),
  g("piercing", 24, 1440, 1439, "Tongue piercing, black and white"),
  g("piercing", 25, 945, 1600, "Septum ring with a high nostril stud"),
];

export const tattoos: GalleryImage[] = [
  g("tattoos", 1, 982, 1600, "Fine-line lioness and cubs tattoo with dates"),
  g("tattoos", 2, 1200, 1600, "Fine-line wildflower bouquet tattoo with script"),
  g("tattoos", 3, 1174, 1600, "Colourful flower-of-life geometric tattoo"),
  g("tattoos", 4, 951, 1600, "Script tattoo on the inner forearm"),
  g("tattoos", 5, 900, 1600, "Crescent moon tattoo with blue butterflies"),
  g("tattoos", 6, 1000, 1600, "Crescent moon and butterfly tattoo, alternate view"),
  g("tattoos", 7, 900, 1600, "Fine-line butterfly and flowers tattoo"),
  g("tattoos", 8, 1146, 1122, "Blackwork plague-doctor bird tattoo"),
  g("tattoos", 9, 852, 1517, "Blackwork plague-doctor cat tattoo"),
  g("tattoos", 10, 1600, 957, "Infinity tattoo with names and paw prints"),
  g("tattoos", 11, 900, 1600, "Fox and cat line tattoo, black and white"),
  g("tattoos", 12, 900, 1600, "Fine red heartbeat-line tattoo"),
  g("tattoos", 13, 900, 1600, "Colour wildflower bouquet tattoo on the shoulder"),
  g("tattoos", 14, 900, 1600, "Small blue forget-me-not tattoo"),
  g("tattoos", 15, 900, 1600, "Colour floral cat outline tattoo"),
  g("tattoos", 16, 1035, 1600, "Purple wildflower tattoo"),
  g("tattoos", 17, 1143, 1600, "Colour tree and deer emblem tattoo"),
  g("tattoos", 18, 900, 1600, "Butterfly and flower tattoo on the foot"),
  g("tattoos", 19, 1045, 1600, "Rainbow-coloured symbol tattoo"),
  g("tattoos", 20, 1290, 1600, "Blackwork plague doctor with rats tattoo"),
  g("tattoos", 21, 900, 1600, "Small star constellation tattoo"),
  g("tattoos", 22, 1047, 1600, "Fine-line poppy seed-head tattoo"),
  g("tattoos", 23, 985, 1600, "Fine-line symbol and swallows tattoo"),
  g("tattoos", 24, 900, 1600, "Small script tattoo on the hand"),
  g("tattoos", 25, 1600, 900, "“Love” script tattoo on the foot"),
];

/** Interleaves the three portfolios so the combined gallery mixes disciplines. */
export const allWork: GalleryImage[] = Array.from(
  { length: Math.max(dreadlocks.length, piercings.length, tattoos.length) },
  (_, i) => [dreadlocks[i], piercings[i], tattoos[i]],
)
  .flat()
  .filter((x): x is GalleryImage => Boolean(x));

export const byId = (id: string) => {
  const found = allWork.find((img) => img.id === id);
  if (!found) throw new Error(`Unknown image ${id}`);
  return found;
};

/** Photos of the studio and the practitioner from the original site's pages. */
export const studio = {
  dorota: { src: "/images/site/dorota-studio.jpg", width: 1200, height: 1600, alt: "Dorota, the studio's piercer, tattoo artist and loctician, in her studio" },
  dorotaEar: { src: "/images/site/home-img-1001.jpg", width: 1026, height: 1600, alt: "Dorota in the studio holding an ear model and piercing forceps" },
  jewelleryWall: { src: "/images/site/home-27037.jpg", width: 900, height: 1600, alt: "Ear, tongue and nose display models showing jewellery on the studio wall" },
  flyer: { src: "/images/site/home-20230526.jpg", width: 739, height: 1600, alt: "Studio flyer beside a gold mirror on vintage newspaper-print wallpaper" },
  chair: { src: "/images/site/home-20260815.jpg", width: 900, height: 1600, alt: "The studio's black treatment chair, ring light and marble feature wall" },
  reception: { src: "/images/site/home-20241014.jpg", width: 1440, height: 1440, alt: "Broadway Beauty Clinic reception desk, where the studio is located on the 2nd floor" },
  patents: { src: "/images/site/retro-equipment.jpg", width: 1600, height: 1200, alt: "Framed vintage patent drawings of early ear-piercing instruments" },
  dreadsMood: { src: "/images/site/dreads-price-1451966.jpg", width: 850, height: 567, alt: "Black and white close-up of a face framed by dreadlocks" },
  priceList: { src: "/images/site/piercing-price-list.png", width: 900, height: 1600, alt: "The studio's original piercing price list graphic" },
  emblem: { src: "/images/site/emblem.png", width: 302, height: 302, alt: "House of Needles emblem: piercing, tattoo, dreadlocks" },
} satisfies Record<string, StudioImage>;

export const galleryCategories = [
  { key: "dreadlocks", label: "Dreadlocks", slug: "dreadlocks", images: dreadlocks },
  { key: "piercing", label: "Body Piercing", slug: "body-piercing", images: piercings },
  { key: "tattoos", label: "Small Tattoos", slug: "small-tattoos", images: tattoos },
] as const;
