/**
 * Studio content, taken from the original website. Prices are transcribed exactly from the
 * original "Price list including titanium jewellery" graphic and the dreadlocks price page.
 */

export type PriceRow = { item: string; price: string; note?: string };
export type PriceGroup = { title: string; subtitle?: string; rows: PriceRow[] };

export const piercingPrices: PriceGroup[] = [
  {
    title: "Ear",
    rows: [
      { item: "Ear lobe / helix", price: "From £20" },
      { item: "Two ear lobes", price: "From £38" },
      { item: "Cosmetic daith", price: "From £38" },
      { item: "Daith — VNS session", price: "£75", note: "†" },
      { item: "Cartilage (rook, tragus, conch, etc.)", price: "£25–£35" },
      { item: "Scaffold (industrial), in two stages", price: "£55" },
    ],
  },
  {
    title: "Facial",
    rows: [
      { item: "Nostril / both nostrils", price: "£35 / £50" },
      { item: "Septum, bridge", price: "£38" },
      { item: "Eyebrow / both", price: "£38 / £55" },
      { item: "Lips — Medusa, Monroe, labret", price: "£38" },
      { item: "Lips — spider bites and snake bites", price: "£50" },
      { item: "Smiley", price: "£30" },
      { item: "Tongue (including downsizing)", price: "£55" },
      { item: "Cheeks", price: "£55" },
    ],
  },
  {
    title: "Body",
    rows: [
      { item: "Navel (belly button)", price: "£45" },
      { item: "Surface bar", price: "£38" },
      { item: "Nipple / both nipples", price: "£38 / £60" },
      { item: "Dermal anchor / diver", price: "£40" },
      { item: "Dermal anchor — each after", price: "£30" },
      { item: "Dermal implant removal", price: "£20" },
    ],
  },
  {
    title: "Genital",
    subtitle: "Female",
    rows: [
      { item: "Christina", price: "£48" },
      { item: "Clitoral hood", price: "£48" },
      { item: "Outer labia — one ring", price: "£45" },
      { item: "Inner labia — one ring", price: "£40" },
    ],
  },
  {
    title: "Genital",
    subtitle: "Male",
    rows: [
      { item: "Prince Albert", price: "£55" },
      { item: "Foreskin", price: "£40" },
      { item: "Frenum", price: "£40" },
      { item: "Scrotum / lorum — one ring / each after", price: "£50 / £45" },
      { item: "Guiche", price: "£55" },
    ],
  },
];

export const jewelleryChanges: PriceRow[] = [
  { item: "Jewellery change", price: "£7" },
  { item: "Genital jewellery change", price: "£10" },
];

export const dreadPrices = {
  extensions: {
    title: "Natural Dreads & Extensions",
    rows: [
      { item: "Short", detail: "Above the shoulder", price: "From £100" },
      { item: "Medium", detail: "Shoulder length", price: "From £150" },
      { item: "Long", detail: "Below the shoulder", price: "From £200" },
    ],
  },
  maintenance: { title: "Maintenance / Locking", detail: "Hourly rate", price: "£30", unit: "per hour" },
  note: "Final pricing may depend on hair length, thickness, desired style and the work required.",
};

export const services = [
  {
    number: "01",
    key: "piercing",
    title: "Body Piercing",
    house: "House of Needles",
    href: "/piercing",
    cta: "Explore Piercing Services",
    description:
      "From your first piercing to your next addition, enjoy a personalised experience with professional piercing services, carefully selected titanium jewellery and detailed aftercare guidance.",
    includes: ["Body piercing", "Microdermal implants", "Jewellery changes", "Titanium jewellery"],
  },
  {
    number: "02",
    key: "dreadlocks",
    title: "Dreadlocks & Extensions",
    house: "House of Dreads",
    href: "/dreadlocks",
    cta: "Explore Dreadlock Services",
    description:
      "Whether you’re beginning your dreadlock journey, looking for extensions or refreshing an existing style, discover dreadlock services tailored to your preferences.",
    includes: [
      "Natural dreadlocks",
      "Synthetic dreadlocks",
      "Natural and synthetic extensions",
      "Maintenance and locking",
      "Repairs and restyling",
      "Mobile appointments (subject to availability)",
    ],
  },
  {
    number: "03",
    key: "tattoos",
    title: "Small Tattoos",
    house: "House of Needles",
    href: "/gallery/small-tattoos",
    cta: "Explore Tattoo Portfolio",
    description:
      "Simple, beautiful and personalised tattoo designs created to complement your individual style. Small tattoos can also be combined with piercing appointments.",
    includes: ["Small tattoos", "Simple personalised designs", "Tattoo and piercing combinations"],
  },
] as const;

/** Hygiene and quality standards exactly as stated on the original site. */
export const standards = [
  { title: "CPD-certified piercer", text: "Performing all types of body piercing and microdermal implants." },
  { title: "Licensed studio", text: "The studio meets strict cleanliness requirements and is licensed by Peterborough City Council." },
  { title: "Type B pressure autoclave", text: "All medical tools and jewellery are sterilised in a Type B pressure autoclave." },
  { title: "Sterile, single-use needles", text: "Every needle is sterile and used once only. No piercing guns." },
  { title: "Hypoallergenic titanium", text: "High-quality hypoallergenic titanium jewellery from a trusted UK supplier." },
  { title: "Aftercare information", text: "After every piercing you receive full information about caring for your new piercing." },
] as const;

export const testimonial = {
  quote:
    "Professional and friendly staff. Studio is clean and prices are competitive. I had very good experience and I’m going to come back. I love my dermal. Good job!",
  name: "Joanna",
  place: "Peterborough",
};

export type Faq = {
  q: string;
  a: string[];
  /** Wording differs from the original site and should be confirmed by the studio before launch. */
  review?: string;
};

export const piercingFaqs: Faq[] = [
  {
    q: "How should I prepare for my piercing?",
    a: [
      "Having a piercing doesn’t require much from you. It is a good idea to have a meal beforehand (not necessarily just before the appointment) to keep your blood sugar at a comfortable level.",
      "Let the studio know which piercing you are planning when you book, so the best time and day can be arranged for you.",
    ],
  },
  {
    q: "Does piercing hurt?",
    a: [
      "Most piercings are most intense for a split second, as the needle goes through and the jewellery is inserted. Many people describe it as a sting that quickly subsides.",
      "Everybody has a different pain threshold: the same piercing can feel painful to one person while another barely notices it. It may hurt more or less than other procedures, such as injections or tattoos.",
    ],
  },
  {
    q: "What piercing equipment is used?",
    a: [
      "Piercings are carried out with sterile, single-use needles — never a piercing gun. Needles cause less tissue trauma than the blunt force of a gun, support a cleaner procedure and allow a more precise piercing angle.",
      "All medical tools and jewellery are sterilised in a Type B pressure autoclave, and jewellery is high-quality hypoallergenic titanium from a trusted UK supplier.",
    ],
  },
  {
    q: "What aftercare is recommended?",
    a: [
      "You will receive full written aftercare information for your specific piercing at your appointment — always follow that first.",
      "In general: clean around the piercing with a sterile saline solution, wash your hands before touching it, and avoid twisting, turning or playing with the jewellery. Leave the jewellery in and don’t change it until the piercing has healed. Healing times vary a lot between piercings, from weeks to many months, so ask before you change anything.",
      "A little bleeding, tenderness or swelling can be normal at first. If you notice signs of infection — spreading redness, heat, increasing pain or swelling, pus, or feeling unwell — contact the studio and seek medical advice from your GP or NHS 111. Don’t remove the jewellery unless a medical professional tells you to.",
    ],
    review:
      "Rewritten from the original aftercare text to follow current general guidance (e.g. no cotton buds, healing time varies by piercing, seek medical advice for infection). Please check against the studio’s own aftercare sheet.",
  },
  {
    q: "What is the age policy?",
    a: [
      "According to the NHS, there is no legal minimum age for most body piercings in England, but performing a nipple or genital piercing on anyone under 16 could be considered an offence — these are never carried out on under-16s.",
      "If you are under 18, you need to attend with your parent or legal guardian.",
    ],
    review:
      "Based on the original site’s wording. Please confirm the studio’s full policy (e.g. ID requirements and any piercings restricted to over-18s) before launch.",
  },
];

export const dreadFaqs: Faq[] = [
  {
    q: "How are dreadlocks made?",
    a: [
      "Hair is locked using hands, a comb and a crochet hook, so the dreadlocks are smooth and tight at the end.",
    ],
  },
  {
    q: "Can I choose the thickness and length?",
    a: [
      "Yes — dreadlocks can be made thinner or thicker, longer or shorter. It’s entirely up to you, and you’re welcome to ask for advice before you start your dreadlock journey.",
    ],
  },
  {
    q: "Are extensions available?",
    a: [
      "Yes. If your hair is too short, extensions can be added, either synthetic or natural, depending on your personal preference.",
      "Whichever type of hair you choose, once it is locked it is hard to tell which dreadlocks are natural and which are added — especially when the colour is well matched.",
    ],
  },
  {
    q: "How long does the initial locking process take?",
    a: [
      "Locking hair is a long process: an initial session can take approximately 6–12 hours, depending on your hair and the result you want.",
      "If that feels too long for one sitting, the session can be split over 2 or 3 days.",
    ],
  },
  {
    q: "How long does maintenance take?",
    a: [
      "Maintenance and repairs are much quicker — usually approximately 2–4 hours in one go. The exact time depends on your hair and what needs to be done.",
    ],
  },
  {
    q: "Can dreadlocks be brushed out?",
    a: [
      "Properly locked dreadlocks can’t be brushed out if you change your mind. It is, however, possible to cut them off and brush out the roots.",
    ],
  },
  {
    q: "Do dreadlocks damage hair?",
    a: [
      "Locking only changes the hair that is locked — your roots and new growth are not affected. Looking after your scalp is important throughout your dreadlock journey.",
      "If you have any concerns about your hair or scalp health, speak to your GP or a trichologist.",
    ],
    review:
      "The original answer recommended specific supplements; that advice has been left out as it isn’t the studio’s area of expertise.",
  },
];
