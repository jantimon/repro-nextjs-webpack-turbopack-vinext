import { type CategoryId, type Product, getProduct, products } from "@example/data";
import { type Store, stores } from "@example/cart";
import { getQuestionsFor, type Question } from "@example/reviews";

export type Technology = { id: string; name: string; summary: string; layers: string[] };
export type UseCase = { title: string; caption: string; tone: "pine" | "sky" | "stone" };
export type Certificate = { mark: string; name: string; explanation: string };
export type Manual = { title: string; format: "PDF" | "Video"; size: string; href: string };
export type FitShares = { small: number; trueToSize: number; large: number };
export type ProsCons = { pros: string[]; cons: string[] };
export type Award = { title: string; year: number };
export type ProductStats = { packedSize: string; season: string; warmth?: string };

type CategoryExtras = {
  stats: ProductStats;
  technologies: Technology[];
  useCases: UseCase[];
  certificates: Certificate[];
  manuals: Manual[];
  fit?: FitShares;
  prosCons: ProsCons;
  awards: Award[];
  rentPerDay?: number;
  tradeInVoucher?: number;
};

const extras: Record<CategoryId, CategoryExtras> = {
  tents: {
    stats: { packedSize: "46 × 15 cm", season: "3 seasons" },
    technologies: [
      {
        id: "dual-coat",
        name: "DualCoat fly",
        summary: "Silicone outside, PU inside: sheds rain and keeps the seams sealed.",
        layers: ["Silicone", "20D ripstop", "PU"],
      },
      {
        id: "hubbed-poles",
        name: "Hubbed pole set",
        summary: "One pre-bent pole set that clips together, so the tent pitches in one go.",
        layers: ["Hub", "DAC alloy", "Clip"],
      },
    ],
    useCases: [
      { title: "Above the tree line", caption: "Low profile in side wind", tone: "stone" },
      { title: "By the lake", caption: "Two doors for two early risers", tone: "sky" },
      { title: "Bike trip", caption: "Short poles fit a handlebar bag", tone: "pine" },
    ],
    certificates: [
      {
        mark: "CM",
        name: "Cleanmill approved fabrics",
        explanation: "Fly and floor come from mills that cut harmful chemicals at the source.",
      },
      {
        mark: "PFC",
        name: "PFC-free coating",
        explanation: "The water-repellent finish works without fluorinated chemicals.",
      },
    ],
    manuals: [
      {
        title: "Pitching guide",
        format: "PDF",
        size: "1.2 MB",
        href: "/manuals/ridge-pitching.pdf",
      },
      {
        title: "Spare parts list",
        format: "PDF",
        size: "340 KB",
        href: "/manuals/ridge-parts.pdf",
      },
      { title: "Pitching in four minutes", format: "Video", size: "3:48", href: "/videos/ridge" },
    ],
    prosCons: {
      pros: ["Quick to pitch alone", "Lots of room for two", "Stays quiet in wind"],
      cons: ["Vestibules are small for big packs", "Pegs bend in rocky ground"],
    },
    awards: [
      { title: "Best in test, Trail Monthly", year: 2026 },
      { title: "Editor's choice, Wild Camp", year: 2025 },
    ],
    rentPerDay: 1200,
    tradeInVoucher: 4000,
  },
  backpacks: {
    stats: { packedSize: "28 litres", season: "All year" },
    technologies: [
      {
        id: "airflow-back",
        name: "AirFlow back panel",
        summary: "A tensioned mesh keeps the pack off your back so sweat can dry.",
        layers: ["Mesh", "Air gap", "Frame"],
      },
    ],
    useCases: [
      { title: "Day on the ridge", caption: "Room for a shell and lunch", tone: "stone" },
      { title: "Hut to hut", caption: "Light enough for long days", tone: "pine" },
      { title: "City break", caption: "Laptop sleeve behind the back panel", tone: "sky" },
    ],
    certificates: [
      {
        mark: "FS",
        name: "Fair Stitch member",
        explanation: "The factory is audited for fair pay and safe working hours.",
      },
    ],
    manuals: [
      {
        title: "Fitting the hip belt",
        format: "PDF",
        size: "860 KB",
        href: "/manuals/pack-fit.pdf",
      },
      { title: "Spare parts list", format: "PDF", size: "210 KB", href: "/manuals/pack-parts.pdf" },
    ],
    prosCons: {
      pros: ["Back stays dry", "Many pockets", "Hip belt carries well"],
      cons: ["Rain cover sold separately"],
    },
    awards: [{ title: "Gear of the year, Ridgeline Journal", year: 2026 }],
    tradeInVoucher: 2000,
  },
  clothing: {
    stats: { packedSize: "Packs into its pocket", season: "All year", warmth: "Light" },
    technologies: [
      {
        id: "three-layer",
        name: "3-layer membrane",
        summary: "Face fabric, membrane and liner bonded into one: waterproof and breathable.",
        layers: ["Face", "Membrane", "Liner"],
      },
      {
        id: "pit-zips",
        name: "Pit zips",
        summary: "Two-way zips under the arms let heat out on the climb.",
        layers: ["Zip", "Mesh", "Flap"],
      },
    ],
    useCases: [
      { title: "Rain on the summit", caption: "Hood fits over a helmet", tone: "stone" },
      { title: "Ski touring", caption: "Pit zips for the way up", tone: "sky" },
      { title: "Commute", caption: "Packs small into a bag", tone: "pine" },
    ],
    certificates: [
      {
        mark: "CM",
        name: "Cleanmill product",
        explanation: "Every fabric and trim meets the Cleanmill chemical limits.",
      },
      {
        mark: "SS",
        name: "SkinSafe Textile 100",
        explanation: "Tested for harmful substances on every part that touches skin.",
      },
    ],
    manuals: [
      {
        title: "Washing and reproofing",
        format: "PDF",
        size: "540 KB",
        href: "/manuals/shell-care.pdf",
      },
    ],
    fit: { small: 0.22, trueToSize: 0.68, large: 0.1 },
    prosCons: {
      pros: ["Fully waterproof", "Hood stays put", "Long cut at the back"],
      cons: ["Runs a little small", "Rustles when you walk"],
    },
    awards: [{ title: "Best value, Outdoor Kit Test", year: 2026 }],
    tradeInVoucher: 2500,
  },
  footwear: {
    stats: { packedSize: "Shaft 16 cm", season: "3 seasons" },
    technologies: [
      {
        id: "dry-lining",
        name: "Waterproof lining",
        summary: "A membrane bootie keeps water out and lets sweat escape.",
        layers: ["Leather", "Membrane", "Lining"],
      },
      {
        id: "grip-sole",
        name: "Grip sole",
        summary: "Deep lugs and a climbing zone at the toe for wet rock.",
        layers: ["Lugs", "Midsole", "Shank"],
      },
    ],
    useCases: [
      { title: "Scree descent", caption: "Stiff sole, stable ankle", tone: "stone" },
      { title: "Wet forest trail", caption: "Grips on roots and mud", tone: "pine" },
      { title: "Via ferrata", caption: "Climbing zone at the toe", tone: "sky" },
    ],
    certificates: [
      {
        mark: "TW",
        name: "Tannery Watch gold",
        explanation: "The tannery scores top marks for water, energy and chemical use.",
      },
    ],
    manuals: [
      {
        title: "Lacing for steep ground",
        format: "PDF",
        size: "690 KB",
        href: "/manuals/boot-lacing.pdf",
      },
      {
        title: "Resoling service",
        format: "PDF",
        size: "180 KB",
        href: "/manuals/boot-resole.pdf",
      },
    ],
    fit: { small: 0.12, trueToSize: 0.61, large: 0.27 },
    prosCons: {
      pros: ["Comfortable from day one", "Dry feet in bogs", "Good grip on rock"],
      cons: ["Wide at the heel", "Laces are short"],
    },
    awards: [{ title: "Best in test, Trail Monthly", year: 2025 }],
    tradeInVoucher: 1500,
  },
  cooking: {
    stats: { packedSize: "Fits in a 900 ml pot", season: "All year" },
    technologies: [
      {
        id: "wind-shield",
        name: "Recessed burner",
        summary: "The flame sits below the rim, so gusts do not blow it out.",
        layers: ["Rim", "Burner", "Valve"],
      },
    ],
    useCases: [
      { title: "Morning coffee", caption: "Boils half a litre in three minutes", tone: "pine" },
      { title: "Windy col", caption: "Burner sits below the rim", tone: "stone" },
      { title: "Canoe trip", caption: "Packs into the pot", tone: "sky" },
    ],
    certificates: [
      {
        mark: "VN",
        name: "VN 417 compliant",
        explanation: "Works safely with standard screw-thread gas canisters.",
      },
    ],
    manuals: [
      {
        title: "Operating instructions",
        format: "PDF",
        size: "720 KB",
        href: "/manuals/stove-manual.pdf",
      },
      {
        title: "Spare parts list",
        format: "PDF",
        size: "150 KB",
        href: "/manuals/stove-parts.pdf",
      },
    ],
    prosCons: {
      pros: ["Very light", "Simmers well", "Packs small"],
      cons: ["No piezo igniter"],
    },
    awards: [],
  },
  sleeping: {
    stats: { packedSize: "22 × 38 cm", season: "Winter", warmth: "Comfort −4 °C" },
    technologies: [
      {
        id: "box-baffles",
        name: "Box baffles",
        summary: "Walls between the chambers keep the down from shifting and leaving cold spots.",
        layers: ["Shell", "Down", "Baffle"],
      },
    ],
    useCases: [
      { title: "Winter camp", caption: "Warm down to −4 °C", tone: "sky" },
      { title: "Alpine hut", caption: "Packs small for the hut", tone: "stone" },
      { title: "Bivouac", caption: "Water-repellent shell", tone: "pine" },
    ],
    certificates: [
      {
        mark: "KDP",
        name: "Kind Down Pledge",
        explanation: "The down comes from birds that were not live-plucked or force-fed.",
      },
      {
        mark: "VN",
        name: "VN 23537",
        explanation: "Comfort and limit temperatures measured in an independent lab.",
      },
    ],
    manuals: [
      {
        title: "Storing and washing down",
        format: "PDF",
        size: "480 KB",
        href: "/manuals/down-care.pdf",
      },
    ],
    prosCons: {
      pros: ["Warm for the weight", "Roomy foot box", "Zip does not snag"],
      cons: ["Hood is tight for tall sleepers"],
    },
    awards: [{ title: "Gear of the year, Ridgeline Journal", year: 2025 }],
    rentPerDay: 900,
    tradeInVoucher: 3000,
  },
  climbing: {
    stats: { packedSize: "Fits in a chalk-bag pocket", season: "All year" },
    technologies: [
      {
        id: "split-webbing",
        name: "Split-webbing waist belt",
        summary: "The load spreads over two thin straps instead of one wide one.",
        layers: ["Webbing", "Foam", "Mesh"],
      },
    ],
    useCases: [
      { title: "Sport crag", caption: "Four gear loops, light belt", tone: "stone" },
      { title: "Multi-pitch", caption: "Comfortable on hanging belays", tone: "sky" },
      { title: "Climbing gym", caption: "Quick to put on", tone: "pine" },
    ],
    certificates: [
      {
        mark: "VN",
        name: "VN 12277",
        explanation: "Meets the national standard for climbing harnesses.",
      },
      {
        mark: "RB",
        name: "RB 105",
        explanation: "Tested by the Ropeworks Board.",
      },
    ],
    manuals: [
      {
        title: "User instructions",
        format: "PDF",
        size: "2.1 MB",
        href: "/manuals/harness-manual.pdf",
      },
      {
        title: "Inspection checklist",
        format: "PDF",
        size: "120 KB",
        href: "/manuals/harness-check.pdf",
      },
    ],
    fit: { small: 0.08, trueToSize: 0.79, large: 0.13 },
    prosCons: {
      pros: ["Comfortable when hanging", "Easy gear loops"],
      cons: ["Leg loops not adjustable"],
    },
    awards: [],
    rentPerDay: 500,
  },
  water: {
    stats: { packedSize: "750 ml", season: "All year" },
    technologies: [
      {
        id: "hollow-fibre",
        name: "Hollow-fibre filter",
        summary: "Thousands of fine tubes hold back bacteria and protozoa as you drink.",
        layers: ["Pre-filter", "Fibres", "Cap"],
      },
    ],
    useCases: [
      { title: "Long trail", caption: "Fill up at any stream", tone: "pine" },
      { title: "Office", caption: "Fits a cup holder", tone: "stone" },
      { title: "Cycling", caption: "One-hand cap", tone: "sky" },
    ],
    certificates: [
      { mark: "BPA", name: "BPA-free", explanation: "No bisphenol A in any part of the bottle." },
      {
        mark: "VN",
        name: "Food-safe to VN 10/2011",
        explanation: "Approved for contact with food and drink.",
      },
    ],
    manuals: [
      { title: "Filter care", format: "PDF", size: "310 KB", href: "/manuals/filter-care.pdf" },
    ],
    prosCons: {
      pros: ["Does not leak", "Easy to clean"],
      cons: ["Cap is hard to open with gloves"],
    },
    awards: [],
  },
};

const staffPicks: Record<string, string> = {
  "tarnwick-ridge-2-tent": "Our store team takes it on every shop trip to the hills.",
  "brackfell-storm-shell-jacket": "The jacket we wear on the shop floor in winter.",
  "tarnwick-summit-mid-boot": "Most of our boot fitters walk in this one.",
};

export function getProductExtras(product: Product): CategoryExtras {
  return extras[product.category];
}

export function getFitShares(productSlug: string): FitShares | undefined {
  const product = getProduct(productSlug);
  return product ? extras[product.category].fit : undefined;
}

export function getProsCons(productSlug: string): ProsCons | undefined {
  const product = getProduct(productSlug);
  return product ? extras[product.category].prosCons : undefined;
}

export function getTopQuestions(productSlug: string): Question[] {
  return getQuestionsFor(productSlug).slice(0, 2);
}

export function getPickupStore(product: Product): Store | undefined {
  return product.stock > 0 ? stores[0] : undefined;
}

export function getStaffPick(productSlug: string): string | undefined {
  return staffPicks[productSlug];
}

/** About one review in eight comes with photos. */
export function getCustomerPhotoCount(productSlug: string): number {
  const product = getProduct(productSlug);
  return product ? Math.min(Math.floor(product.reviewCount / 8), 12) : 0;
}

/** The two products in the same category with the closest price. */
export function getClosestProducts(product: Product): Product[] {
  return products
    .filter((other) => other.category === product.category && other.slug !== product.slug)
    .sort(
      (first, second) =>
        Math.abs(first.price - product.price) - Math.abs(second.price - product.price),
    )
    .slice(0, 2);
}

/** Products from other categories that go with this one, cheapest first. */
export function getMatchingProducts(product: Product): Product[] {
  return products
    .filter((other) => other.category !== product.category && other.brand === product.brand)
    .sort((first, second) => first.price - second.price)
    .slice(0, 8);
}
