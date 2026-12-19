import { type CategoryId, type Product, products } from "@example/data";

export type Spec = { label: string; value: string };
export type SpecGroupData = { title: string; specs: Spec[] };
export type Material = { name: string; part: string; share: number; recycled: boolean };
export type CareSymbol = "wash30" | "handWash" | "noBleach" | "noTumbleDry" | "noIron" | "airDry";
export type BoxItem = { name: string; count: number };
export type FaqEntry = { id: string; question: string; answer: string };
export type SizeChart = { columns: string[]; rows: string[][]; fitNote: string };

type CategoryDetails = {
  description: string[];
  highlights: string[];
  usage: string[];
  specs: SpecGroupData[];
  materials: Material[];
  certificates: string[];
  care: CareSymbol[];
  inTheBox: BoxItem[];
  faq: FaqEntry[];
  warrantyYears: number;
  sparePartsYears: number;
  sizes?: string[];
  sizeChart?: SizeChart;
  expertTip: { author: string; store: string; text: string };
};

const details: Record<CategoryId, CategoryDetails> = {
  tents: {
    description: [
      "Pitch the inner and fly together in one go: the colour-coded clips and pole sleeves mean you are under cover in about four minutes, even in rain.",
      "Two doors and two vestibules give each sleeper their own way out and a dry place for boots and packs. Mesh panels high on the inner wall keep condensation down on still nights.",
      "The fly is a 20D ripstop nylon with a silicone coating on the outside and a PU coating on the inside, so it sheds water and stays quiet in the wind.",
    ],
    highlights: [
      "Pitches fly-first or all in one",
      "Two doors, two vestibules",
      "Colour-coded poles and clips",
      "Fits in a 50-litre pack",
    ],
    usage: ["Backpacking", "Bikepacking", "Three-season camping"],
    specs: [
      {
        title: "Dimensions",
        specs: [
          { label: "Floor area", value: "2.9 m²" },
          { label: "Inner height", value: "105 cm" },
          { label: "Packed size", value: "46 × 15 cm" },
        ],
      },
      {
        title: "Weather protection",
        specs: [
          { label: "Fly hydrostatic head", value: "3,000 mm" },
          { label: "Floor hydrostatic head", value: "5,000 mm" },
          { label: "Poles", value: "Aluminium DAC, 8.7 mm" },
        ],
      },
    ],
    materials: [
      { name: "Nylon ripstop 20D", part: "Fly", share: 46, recycled: false },
      { name: "Polyester mesh", part: "Inner", share: 22, recycled: true },
      { name: "Nylon 30D", part: "Floor", share: 20, recycled: false },
      { name: "Aluminium", part: "Poles", share: 12, recycled: false },
    ],
    certificates: ["Cleanmill approved fabrics", "PFC-free coating"],
    care: ["handWash", "noBleach", "noTumbleDry", "airDry"],
    inTheBox: [
      { name: "Tent with fly and inner", count: 1 },
      { name: "Pole set", count: 2 },
      { name: "Aluminium pegs", count: 12 },
      { name: "Guy lines", count: 6 },
      { name: "Repair sleeve", count: 1 },
      { name: "Stuff sack", count: 1 },
    ],
    faq: [
      {
        id: "footprint",
        question: "Do I need a footprint?",
        answer:
          "The floor is waterproof on its own. A footprint protects it on rough ground and adds about 180 g.",
      },
      {
        id: "winter",
        question: "Can I use the tent in winter?",
        answer:
          "It is a three-season tent. It handles light snow, but the mesh inner lets in spindrift in strong wind.",
      },
      {
        id: "seams",
        question: "Are the seams taped?",
        answer: "Yes, the fly and floor seams are taped at the factory.",
      },
    ],
    warrantyYears: 3,
    sparePartsYears: 10,
    expertTip: {
      author: "Jonas",
      store: "Cairnline Kestrel Quay",
      text: "Practise the pitch once in the garden. On the first wet evening you will be glad you know which clip goes where.",
    },
  },
  backpacks: {
    description: [
      "The back system sits on a ventilated mesh panel, so air moves between you and the pack on long climbs.",
      "Side pockets take a one-litre bottle you can reach without stopping, and the lid has a key clip and a separate pocket for maps.",
      "The hip belt pockets hold a phone and a snack bar each and close with water-resistant zips.",
    ],
    highlights: [
      "Ventilated mesh back",
      "Hip belt pockets for phone and snacks",
      "Rain cover in the base pocket",
      "Hydration sleeve for 3-litre bladders",
    ],
    usage: ["Day hikes", "Hut-to-hut tours", "Travel"],
    specs: [
      {
        title: "Fit",
        specs: [
          { label: "Back length", value: "44–52 cm, adjustable" },
          { label: "Hip belt", value: "68–120 cm" },
          { label: "Load range", value: "up to 12 kg" },
        ],
      },
      {
        title: "Storage",
        specs: [
          { label: "Volume", value: "28 litres" },
          { label: "Pockets", value: "7" },
          { label: "Hydration", value: "Sleeve and hose port" },
        ],
      },
    ],
    materials: [
      { name: "Recycled nylon 210D", part: "Body", share: 58, recycled: true },
      { name: "Polyester mesh", part: "Back panel", share: 24, recycled: true },
      { name: "Polyurethane foam", part: "Hip belt", share: 12, recycled: false },
      { name: "Aluminium", part: "Frame", share: 6, recycled: false },
    ],
    certificates: ["Fair Stitch member", "PFC-free coating"],
    care: ["handWash", "noBleach", "noTumbleDry", "airDry"],
    inTheBox: [
      { name: "Backpack", count: 1 },
      { name: "Rain cover", count: 1 },
      { name: "Fitting guide", count: 1 },
    ],
    faq: [
      {
        id: "carry-on",
        question: "Is it allowed as cabin luggage?",
        answer: "With the lid packed flat it measures 55 × 30 × 22 cm, which most airlines accept.",
      },
      {
        id: "women",
        question: "Is there a women's fit?",
        answer:
          "The adjustable back fits most torsos. A version with a shorter back and S-shaped straps follows in spring.",
      },
    ],
    warrantyYears: 5,
    sparePartsYears: 8,
    expertTip: {
      author: "Ana",
      store: "Cairnline Elderbank",
      text: "Load the heavy things close to your back and between the shoulder blades. The pack will feel two kilos lighter.",
    },
  },
  clothing: {
    description: [
      "A three-layer shell for days when the forecast is wrong. The membrane keeps rain out and lets steam from a hard climb escape.",
      "Pit zips open from the elbow to the waist, and the hood fits over a helmet and adjusts with one hand.",
      "Two chest pockets sit above a hip belt, so you can reach them while you carry a pack.",
    ],
    highlights: [
      "Three-layer waterproof membrane",
      "Helmet-compatible hood",
      "Pit zips for venting",
      "Pockets clear of the hip belt",
    ],
    usage: ["Hiking", "Ski touring", "City"],
    specs: [
      {
        title: "Protection",
        specs: [
          { label: "Waterproof rating", value: "20,000 mm" },
          { label: "Breathability", value: "20,000 g/m²/24 h" },
          { label: "Seams", value: "Fully taped" },
        ],
      },
      {
        title: "Fit",
        specs: [
          { label: "Cut", value: "Regular, room for a fleece" },
          { label: "Back length (size M)", value: "76 cm" },
        ],
      },
    ],
    materials: [
      { name: "Recycled polyester", part: "Outer", share: 64, recycled: true },
      { name: "ePTFE-free membrane", part: "Membrane", share: 21, recycled: false },
      { name: "Polyamide tricot", part: "Lining", share: 15, recycled: true },
    ],
    certificates: ["Cleanmill product", "SkinSafe Textile 100"],
    care: ["wash30", "noBleach", "noIron", "airDry"],
    inTheBox: [
      { name: "Jacket", count: 1 },
      { name: "Spare cord lock", count: 2 },
    ],
    faq: [
      {
        id: "reproof",
        question: "How do I reproof the jacket?",
        answer:
          "Wash it, then tumble dry on low for 20 minutes. When water stops beading, use a wash-in proofer.",
      },
      {
        id: "size",
        question: "Should I size up for layers?",
        answer: "No. The cut leaves room for a fleece or a light down jacket underneath.",
      },
    ],
    warrantyYears: 2,
    sparePartsYears: 5,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    sizeChart: {
      columns: ["Size", "Chest (cm)", "Waist (cm)", "Hip (cm)", "Arm (cm)"],
      rows: [
        ["XS", "84–88", "72–76", "86–90", "82"],
        ["S", "88–94", "76–82", "90–96", "84"],
        ["M", "94–100", "82–88", "96–102", "86"],
        ["L", "100–106", "88–94", "102–108", "88"],
        ["XL", "106–112", "94–100", "108–114", "90"],
        ["XXL", "112–118", "100–106", "114–120", "92"],
      ],
      fitNote: "Between two sizes? Pick the larger one if you wear thick layers underneath.",
    },
    expertTip: {
      author: "Lea",
      store: "Cairnline Kestrel Quay",
      text: "Close all zips and hook-and-loop tabs before washing, and skip the fabric softener: it clogs the membrane.",
    },
  },
  footwear: {
    description: [
      "A mid-cut boot for long days on rough paths. The waterproof lining keeps feet dry in wet grass and shallow streams.",
      "The lacing runs down to the toe, so you can loosen the forefoot on long descents and tighten the heel for climbs.",
      "The rubber sole has deep lugs for mud and a flat climbing zone at the toe for rock steps.",
    ],
    highlights: [
      "Waterproof, breathable lining",
      "Lacing to the toe",
      "Resoleable",
      "Climbing zone at the toe",
    ],
    usage: ["Hiking", "Trekking", "Via ferrata"],
    specs: [
      {
        title: "Construction",
        specs: [
          { label: "Upper", value: "Nubuck leather, 1.8 mm" },
          { label: "Lining", value: "Waterproof membrane" },
          { label: "Drop", value: "12 mm" },
        ],
      },
      {
        title: "Sole",
        specs: [
          { label: "Outsole", value: "Rubber, 5 mm lugs" },
          { label: "Midsole", value: "EVA with nylon shank" },
          { label: "Weight per pair (EU 42)", value: "1,240 g" },
        ],
      },
    ],
    materials: [
      { name: "Nubuck leather", part: "Upper", share: 48, recycled: false },
      { name: "Rubber", part: "Outsole", share: 28, recycled: false },
      { name: "EVA", part: "Midsole", share: 16, recycled: false },
      { name: "Recycled polyester", part: "Lining", share: 8, recycled: true },
    ],
    certificates: ["Tannery Watch gold"],
    care: ["handWash", "noBleach", "noTumbleDry", "airDry"],
    inTheBox: [
      { name: "Pair of boots", count: 1 },
      { name: "Spare laces", count: 2 },
      { name: "Insole", count: 2 },
    ],
    faq: [
      {
        id: "break-in",
        question: "Do the boots need breaking in?",
        answer: "Wear them for a few short walks first. The leather softens after about 20 km.",
      },
      {
        id: "resole",
        question: "Can the boots be resoled?",
        answer: "Yes. Our repair service resoles them in about three weeks.",
      },
    ],
    warrantyYears: 2,
    sparePartsYears: 10,
    sizes: ["39", "40", "41", "42", "43", "44", "45", "46"],
    sizeChart: {
      columns: ["EU", "UK", "US", "Foot length (cm)"],
      rows: [
        ["39", "6", "7", "24.6"],
        ["40", "6.5", "7.5", "25.3"],
        ["41", "7.5", "8.5", "26.0"],
        ["42", "8", "9", "26.6"],
        ["43", "9", "10", "27.3"],
        ["44", "9.5", "10.5", "28.0"],
        ["45", "10.5", "11.5", "28.6"],
        ["46", "11", "12", "29.3"],
      ],
      fitNote: "Measure your feet in the evening and add about 1 cm of room for long descents.",
    },
    expertTip: {
      author: "Tom",
      store: "Cairnline Kestrel Quay",
      text: "Try boots on with the socks you hike in. A thick merino sock can take up half a size.",
    },
  },
  cooking: {
    description: [
      "Boils a litre of water in about three and a half minutes on a standard gas canister.",
      "The burner head has a wide flame spread, so it simmers without burning porridge to the pot.",
      "The pot supports fold away and the whole stove fits inside a 900 ml pot with a 100 g canister.",
    ],
    highlights: [
      "Boils 1 litre in 3.5 minutes",
      "Folds into a 900 ml pot",
      "Fine simmer control",
      "Works with standard screw canisters",
    ],
    usage: ["Backpacking", "Bikepacking", "Car camping"],
    specs: [
      {
        title: "Performance",
        specs: [
          { label: "Output", value: "2.6 kW" },
          { label: "Boil time (1 litre)", value: "3 min 30 s" },
          { label: "Burn time (230 g canister)", value: "about 60 min" },
        ],
      },
      {
        title: "Size",
        specs: [
          { label: "Packed size", value: "7 × 5 × 8 cm" },
          { label: "Pot supports", value: "Three, folding" },
        ],
      },
    ],
    materials: [
      { name: "Stainless steel", part: "Pot supports", share: 55, recycled: false },
      { name: "Brass", part: "Valve", share: 30, recycled: false },
      { name: "Aluminium", part: "Burner", share: 15, recycled: true },
    ],
    certificates: ["VN 417 compliant"],
    care: ["handWash", "airDry"],
    inTheBox: [
      { name: "Stove", count: 1 },
      { name: "Storage pouch", count: 1 },
      { name: "Instructions", count: 1 },
    ],
    faq: [
      {
        id: "canister",
        question: "Which canisters fit?",
        answer: "Every screw-thread canister to VN 417. Pierceable cartridges do not fit.",
      },
      {
        id: "flight",
        question: "Can I take the stove on a plane?",
        answer: "The stove, yes, once it is clean and dry. Gas canisters are not allowed.",
      },
    ],
    warrantyYears: 3,
    sparePartsYears: 10,
    expertTip: {
      author: "Mika",
      store: "Cairnline Fellside",
      text: "In cold weather keep the canister in your sleeping bag overnight. Warm gas burns much better in the morning.",
    },
  },
  sleeping: {
    description: [
      "A mummy bag for spring nights in the hills and autumn trips above the tree line.",
      "Baffles run across the body and around the feet, so the down stays in place and does not leave cold spots.",
      "The two-way zip lets you vent the bag from the foot end on warmer nights.",
    ],
    highlights: [
      "Comfort rating −4 °C",
      "Responsibly sourced 700 fill power down",
      "Two-way, anti-snag zip",
      "Packs to the size of a loaf of bread",
    ],
    usage: ["Backpacking", "Hut trips", "Winter camping"],
    specs: [
      {
        title: "Temperature",
        specs: [
          { label: "Comfort", value: "−4 °C" },
          { label: "Limit", value: "−10 °C" },
          { label: "Extreme", value: "−26 °C" },
        ],
      },
      {
        title: "Size",
        specs: [
          { label: "Fits body length", value: "up to 185 cm" },
          { label: "Packed size", value: "24 × 20 cm" },
          { label: "Fill weight", value: "740 g" },
        ],
      },
    ],
    materials: [
      { name: "Duck down 700 cuin", part: "Fill", share: 62, recycled: false },
      { name: "Recycled nylon 20D", part: "Shell", share: 26, recycled: true },
      { name: "Polyamide", part: "Lining", share: 12, recycled: false },
    ],
    certificates: ["Kind Down Pledge", "VN 23537"],
    care: ["wash30", "noBleach", "noIron", "airDry"],
    inTheBox: [
      { name: "Sleeping bag", count: 1 },
      { name: "Compression sack", count: 1 },
      { name: "Storage bag", count: 1 },
    ],
    faq: [
      {
        id: "store",
        question: "How should I store the bag at home?",
        answer:
          "Loose, in the large storage bag. Keeping it compressed for months flattens the down.",
      },
      {
        id: "wash",
        question: "Can I wash it at home?",
        answer:
          "Yes, in a front loader at 30 °C with down wash. Dry it in a tumble dryer with three tennis balls.",
      },
    ],
    warrantyYears: 5,
    sparePartsYears: 5,
    expertTip: {
      author: "Saskia",
      store: "Cairnline Brookmoor",
      text: "The comfort rating assumes a good pad. On a thin foam mat, add five degrees to every number.",
    },
  },
  climbing: {
    description: [
      "A light all-round harness for the gym, the crag and long multi-pitch days.",
      "The waist belt spreads the load across a wide band of foam, so hanging belays stay bearable.",
      "Four gear loops and two clips for ice screws give room for a full rack.",
    ],
    highlights: [
      "Four gear loops",
      "Adjustable leg loops",
      "Wear indicator on the belay loop",
      "Weighs 360 g in size M",
    ],
    usage: ["Sport climbing", "Multi-pitch", "Climbing gym"],
    specs: [
      {
        title: "Safety",
        specs: [
          { label: "Standard", value: "VN 12277 type C" },
          { label: "Belay loop strength", value: "15 kN" },
        ],
      },
      {
        title: "Fit",
        specs: [
          { label: "Waist (size M)", value: "76–86 cm" },
          { label: "Leg loops (size M)", value: "50–60 cm" },
          { label: "Gear loops", value: "4" },
        ],
      },
    ],
    materials: [
      { name: "Polyamide webbing", part: "Belt and loops", share: 70, recycled: false },
      { name: "EVA foam", part: "Padding", share: 20, recycled: false },
      { name: "Aluminium", part: "Buckles", share: 10, recycled: false },
    ],
    certificates: ["VN 12277", "RB 105"],
    care: ["handWash", "noBleach", "noTumbleDry", "airDry"],
    inTheBox: [
      { name: "Harness", count: 1 },
      { name: "Storage bag", count: 1 },
      { name: "Inspection log", count: 1 },
    ],
    faq: [
      {
        id: "lifetime",
        question: "How long can I use the harness?",
        answer:
          "Up to ten years from manufacture if unused, and less with frequent use. Retire it after a hard fall or when the wear indicator shows.",
      },
      {
        id: "ice",
        question: "Is it suitable for ice climbing?",
        answer: "Yes. Two slots on the waist belt take ice clipper carabiners.",
      },
    ],
    warrantyYears: 3,
    sparePartsYears: 0,
    expertTip: {
      author: "Rafael",
      store: "Cairnline Fennmoor",
      text: "Hang in the harness in the store for a minute. Comfort on a hanging belay is the only test that matters.",
    },
  },
  water: {
    description: [
      "A bottle that fits through cup holders, pack side pockets and the narrow shelf in a hut.",
      "The wide mouth takes ice cubes and a filter, and the lid seals tight enough to sit next to a sleeping bag.",
      "Made from BPA-free copolyester that does not take on the taste of tea or electrolyte drinks.",
    ],
    highlights: ["Leak-proof lid", "Wide mouth for ice and filters", "BPA-free", "Dishwasher-safe"],
    usage: ["Hiking", "Office", "Cycling"],
    specs: [
      {
        title: "Size",
        specs: [
          { label: "Volume", value: "750 ml" },
          { label: "Diameter", value: "7.4 cm" },
          { label: "Height", value: "22 cm" },
        ],
      },
      {
        title: "Use",
        specs: [
          { label: "Temperature range", value: "−20 to 100 °C" },
          { label: "Thread", value: "Standard 63 mm wide mouth" },
        ],
      },
    ],
    materials: [
      { name: "Copolyester", part: "Bottle", share: 82, recycled: false },
      { name: "Polypropylene", part: "Lid", share: 18, recycled: true },
    ],
    certificates: ["BPA-free", "Food-safe to VN 10/2011"],
    care: ["wash30", "airDry"],
    inTheBox: [{ name: "Bottle with lid", count: 1 }],
    faq: [
      {
        id: "hot",
        question: "Can I fill it with boiling water?",
        answer: "Yes, up to 100 °C. Leave the lid off until the water has cooled a little.",
      },
      {
        id: "filter",
        question: "Which filters fit?",
        answer: "Every filter with a standard wide-mouth thread, including our Squeeze filter.",
      },
    ],
    warrantyYears: 2,
    sparePartsYears: 5,
    expertTip: {
      author: "Noor",
      store: "Cairnline Elderbank",
      text: "A spoonful of baking soda and warm water overnight removes any taste the bottle picked up.",
    },
  },
};

export function getProductDetails(product: Product): CategoryDetails {
  return details[product.category];
}

const swatches: Record<string, string> = {
  Moss: "var(--palette-pine-600)",
  Sage: "var(--palette-pine-300)",
  Olive: "var(--palette-pine-700)",
  Teal: "var(--palette-pine-400)",
  Lime: "var(--palette-pine-200)",
  Ember: "var(--palette-ember-500)",
  Rust: "var(--palette-ember-700)",
  Coral: "var(--palette-ember-300)",
  Sun: "var(--palette-sun-500)",
  Sand: "var(--palette-sun-100)",
  Oat: "var(--palette-stone-100)",
  Stone: "var(--palette-stone-300)",
  Grey: "var(--palette-stone-400)",
  Silver: "var(--palette-stone-200)",
  Titanium: "var(--palette-stone-500)",
  Slate: "var(--palette-stone-600)",
  Charcoal: "var(--palette-stone-800)",
  Smoke: "var(--palette-stone-700)",
  Black: "var(--palette-stone-900)",
  Brown: "var(--palette-ember-900)",
  Sky: "var(--palette-sky-300)",
  Blue: "var(--palette-sky-500)",
  Navy: "var(--palette-sky-700)",
  Ink: "var(--palette-stone-900)",
  Clear: "var(--palette-stone-0)",
};

export function getSwatch(colorName: string): string {
  return swatches[colorName] ?? "var(--palette-stone-300)";
}

/** Sizes that are out of stock, derived from the stock level so the list stays stable. */
export function getSoldOutSizes(product: Product, sizes: string[]): string[] {
  if (product.stock === 0) {
    return sizes;
  }
  return sizes.filter((_size, index) => (index + product.stock) % 5 === 0);
}

const accessoryCategories: Record<CategoryId, CategoryId[]> = {
  tents: ["sleeping", "cooking"],
  backpacks: ["water", "clothing"],
  clothing: ["backpacks", "footwear"],
  footwear: ["clothing", "backpacks"],
  cooking: ["water", "tents"],
  sleeping: ["tents", "clothing"],
  climbing: ["backpacks", "water"],
  water: ["cooking", "backpacks"],
};

/** In-stock products from related categories that cost less than the product itself. */
export function getAccessories(product: Product): Product[] {
  const categories = accessoryCategories[product.category];
  return products.filter(
    (other) =>
      categories.includes(other.category) && other.stock > 0 && other.price < product.price,
  );
}
