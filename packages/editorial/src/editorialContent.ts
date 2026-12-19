import type { CategoryId } from "@example/data";

export type Author = { name: string; role: string; bio: string };

export type GuideBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "tip"; title: string; text: string; tone?: "tip" | "warning" }
  | { kind: "figure"; caption: string; category: CategoryId; ratio?: "wide" | "square" }
  | { kind: "product"; productSlug: string; season: string; note: string };

export type GuideSection = { id: string; heading: string; blocks: GuideBlock[] };

export type ChecklistItem = { id: string; label: string };

export type GuideContent = {
  slug: string;
  author: string;
  updatedLabel: string;
  sections: GuideSection[];
  checklist: ChecklistItem[];
  productSlugs: string[];
};

export type StoryBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "quote"; text: string; attribution: string }
  | { kind: "figure"; caption: string; category: CategoryId };

export type StoryPhoto = { id: string; caption: string; category: CategoryId };

export type RouteFacts = {
  distanceKm: number;
  ascentMeters: number;
  days: number;
  difficulty: "Easy" | "Moderate" | "Demanding" | "Alpine";
};

export type StoryContent = {
  id: string;
  place: string;
  region: string;
  dateLabel: string;
  intro: string;
  facts?: RouteFacts;
  blocks: StoryBlock[];
  photos: StoryPhoto[];
  gear: { productSlug: string; material: string; note: string }[];
};

export type BrandContent = {
  slug: string;
  claim: string;
  teaser: string;
  story: string[];
  timeline: { year: number; text: string }[];
  values: {
    repairYears: number;
    recycledShare: number;
    fairStitch: boolean;
    ecoScore: "A" | "B" | "C" | "D" | "E";
  };
};

export type ClubLevel = {
  id: "trail" | "summit" | "expedition";
  name: string;
  /** Yearly spend in cents needed to reach the level. */
  threshold: number;
  pointsPerEuro: number;
  benefits: string[];
};

export const authors: Author[] = [
  {
    name: "Mara Lind",
    role: "Tents and shelters buyer",
    bio: "Mara has tested every tent we sell on a windy ridge before it reaches the shelf. She spends about forty nights a year outside.",
  },
  {
    name: "Jonas Weber",
    role: "Store lead, winter gear",
    bio: "Jonas runs the winter department in our lakeside store and leads the free sleeping-bag clinics every November.",
  },
  {
    name: "Priya Nair",
    role: "Clothing editor",
    bio: "Priya writes our layering and rainwear advice and keeps a spreadsheet of every shell she has soaked through.",
  },
  {
    name: "Lea Brunner",
    role: "Repair workshop",
    bio: "Lea fixes poles, zips and seams in our workshop and teaches the field-repair course.",
  },
  {
    name: "Tom Okafor",
    role: "Camp kitchen specialist",
    bio: "Tom cooks on a canister stove at least once a week, often on the office balcony.",
  },
];

const guideContent: GuideContent[] = [
  {
    slug: "choosing-a-backpacking-tent",
    author: "Mara Lind",
    updatedLabel: "Updated 4 Nov",
    sections: [
      {
        id: "capacity",
        heading: "How many people, really?",
        blocks: [
          {
            kind: "paragraph",
            text: "Tent capacity counts sleeping pads, not people with packs. A two-person tent fits two standard pads side by side and little else, so many pairs buy a three-person tent when they hike for more than a weekend.",
          },
          {
            kind: "tip",
            title: "Measure your pad",
            text: "Wide pads (64 cm) do not fit two abreast in most two-person floors. Check the floor width against your pads before you order.",
          },
          {
            kind: "figure",
            caption: "Two regular pads in a 130 cm floor leave room for boots at the head end.",
            category: "tents",
            ratio: "wide",
          },
        ],
      },
      {
        id: "weight",
        heading: "Weight and packed size",
        blocks: [
          {
            kind: "paragraph",
            text: "For multi-day trips aim for less than 1.5 kg per person for the whole shelter. Split the tent between two packs: one carries the inner and fly, the other the poles and pegs.",
          },
          {
            kind: "product",
            productSlug: "tarnwick-ridge-2-tent",
            season: "3-season",
            note: "Our pick for pairs: two doors and 1.48 kg.",
          },
          {
            kind: "product",
            productSlug: "tarnwick-ridge-1-tent",
            season: "3-season",
            note: "The solo version with a steeper inner wall.",
          },
        ],
      },
      {
        id: "doors",
        heading: "Doors, vestibules and ventilation",
        blocks: [
          {
            kind: "paragraph",
            text: "Two doors mean nobody climbs over anyone at night. Each door should have its own vestibule large enough for a pack and boots.",
          },
          {
            kind: "tip",
            title: "Condensation is not a leak",
            text: "Water on the inside of the fly on a cold, still night is condensation. Open both vents and pitch away from streams.",
            tone: "warning",
          },
        ],
      },
      {
        id: "pitching",
        heading: "Pitching in wind",
        blocks: [
          {
            kind: "paragraph",
            text: "Pitch the narrow end into the wind, peg the windward corners first and use every guy line. Practise once at home: the first pitch on a hillside at dusk is not the time to read instructions.",
          },
          {
            kind: "figure",
            caption: "Guy lines tensioned at 45° keep the fly off the inner.",
            category: "tents",
            ratio: "square",
          },
          {
            kind: "product",
            productSlug: "brackfell-flat-tarp",
            season: "All year",
            note: "A tarp over the door gives a dry place to cook.",
          },
        ],
      },
    ],
    checklist: [
      { id: "inner", label: "Inner tent" },
      { id: "fly", label: "Fly sheet" },
      { id: "poles", label: "Poles and spare pole sleeve" },
      { id: "pegs", label: "Pegs (two more than you need)" },
      { id: "guylines", label: "Guy lines and tensioners" },
      { id: "footprint", label: "Footprint" },
      { id: "repair", label: "Repair tape and patch kit" },
    ],
    productSlugs: [
      "tarnwick-ridge-2-tent",
      "tarnwick-ridge-1-tent",
      "brackfell-flat-tarp",
      "ollvan-air-lite-pad",
      "tarnwick-alpine-minus-10-bag",
    ],
  },
  {
    slug: "fitting-a-trekking-pack",
    author: "Jonas Weber",
    updatedLabel: "Updated 21 Oct",
    sections: [
      {
        id: "back-length",
        heading: "Measure your back length",
        blocks: [
          {
            kind: "paragraph",
            text: "Back length runs from the bony bump at the base of your neck to the top of your hip bones. Pack sizes follow this measure, not your height.",
          },
          {
            kind: "figure",
            caption: "Measure along the spine with a soft tape.",
            category: "backpacks",
            ratio: "square",
          },
        ],
      },
      {
        id: "hip-belt",
        heading: "Hip belt first",
        blocks: [
          {
            kind: "paragraph",
            text: "Load the pack with 8 to 10 kg, then close the hip belt so its padding sits on top of your hip bones. About 80 percent of the weight belongs there.",
          },
          {
            kind: "tip",
            title: "Then the shoulders",
            text: "Pull the shoulder straps snug, then the load lifters to about 45°. Loosen them on long descents.",
          },
          {
            kind: "product",
            productSlug: "sorrel-peak-trek-55",
            season: "All year",
            note: "Adjustable back system from 42 to 52 cm.",
          },
        ],
      },
    ],
    checklist: [
      { id: "rain-cover", label: "Rain cover" },
      { id: "dry-bags", label: "Dry bags for sleeping bag and clothes" },
      { id: "bladder", label: "Hydration bladder" },
    ],
    productSlugs: ["sorrel-peak-trek-55", "sorrel-peak-trail-28", "ollvan-flow-12"],
  },
  {
    slug: "layering-for-cold-hikes",
    author: "Priya Nair",
    updatedLabel: "Updated 9 Nov",
    sections: [
      {
        id: "base",
        heading: "Base layer",
        blocks: [
          {
            kind: "paragraph",
            text: "Merino or synthetic, never cotton. The base layer moves sweat away from the skin; it should fit close without squeezing.",
          },
          {
            kind: "product",
            productSlug: "hollin-merino-150-tee",
            season: "All year",
            note: "150 g merino, warm when damp.",
          },
        ],
      },
      {
        id: "mid-shell",
        heading: "Mid layer and shell",
        blocks: [
          {
            kind: "paragraph",
            text: "A fleece or light insulated jacket traps warm air. The shell stops wind and rain. Take the mid layer off before a climb, not halfway up.",
          },
          {
            kind: "tip",
            title: "Start cold",
            text: "If you are warm at the trailhead, you will be soaked ten minutes later.",
          },
        ],
      },
    ],
    checklist: [
      { id: "base", label: "Base layer top" },
      { id: "fleece", label: "Fleece" },
      { id: "puffy", label: "Insulated jacket" },
      { id: "shell", label: "Rain shell" },
      { id: "hat", label: "Hat and gloves" },
    ],
    productSlugs: [
      "hollin-merino-150-tee",
      "hollin-grid-fleece",
      "brackfell-loft-down-jacket",
      "brackfell-storm-shell-jacket",
    ],
  },
  {
    slug: "breaking-in-hiking-boots",
    author: "Lea Brunner",
    updatedLabel: "Updated 2 Oct",
    sections: [
      {
        id: "first-week",
        heading: "The first week",
        blocks: [
          {
            kind: "paragraph",
            text: "Wear new boots around the house, then on short walks. Lace them firmly over the instep so the heel stays put.",
          },
          {
            kind: "tip",
            title: "Hot spots",
            text: "Stop at the first warm spot on your heel and tape it. A blister takes a week to heal; tape takes a minute.",
            tone: "warning",
          },
        ],
      },
    ],
    checklist: [
      { id: "socks", label: "Two pairs of hiking socks" },
      { id: "tape", label: "Blister tape" },
    ],
    productSlugs: ["tarnwick-summit-mid-boot", "ollvan-dash-trail-runner"],
  },
  {
    slug: "sleeping-bag-temperature-ratings",
    author: "Jonas Weber",
    updatedLabel: "Updated 30 Oct",
    sections: [
      {
        id: "ratings",
        heading: "Comfort, limit, extreme",
        blocks: [
          {
            kind: "paragraph",
            text: "Comfort is the temperature at which a cold sleeper stays warm lying on their back. Limit is where a warm sleeper stays warm curled up. Ignore extreme: it is a survival figure.",
          },
          {
            kind: "product",
            productSlug: "tarnwick-alpine-minus-10-bag",
            season: "Winter",
            note: "Comfort −4 °C, limit −10 °C.",
          },
        ],
      },
    ],
    checklist: [
      { id: "bag", label: "Sleeping bag" },
      { id: "pad", label: "Pad with an R-value of 4 or more" },
      { id: "liner", label: "Liner" },
    ],
    productSlugs: ["tarnwick-alpine-minus-10-bag", "ollvan-air-lite-pad"],
  },
  {
    slug: "cooking-on-a-gas-canister-stove",
    author: "Tom Okafor",
    updatedLabel: "Updated 18 Oct",
    sections: [
      {
        id: "fuel",
        heading: "How much fuel",
        blocks: [
          {
            kind: "paragraph",
            text: "Plan 15 to 20 g of gas per person per day for boiling water. Real cooking takes about twice as much.",
          },
          {
            kind: "product",
            productSlug: "brackfell-pocket-stove",
            season: "3-season",
            note: "Folds into the 900 ml pot.",
          },
        ],
      },
    ],
    checklist: [
      { id: "stove", label: "Stove" },
      { id: "canister", label: "Gas canister" },
      { id: "lighter", label: "Lighter" },
      { id: "pot", label: "Pot and lid" },
    ],
    productSlugs: ["brackfell-pocket-stove", "brackfell-titan-pot-900", "hollin-camp-mug"],
  },
  {
    slug: "first-climbing-harness",
    author: "Lea Brunner",
    updatedLabel: "Updated 7 Oct",
    sections: [
      {
        id: "fit",
        heading: "Fit at the waist",
        blocks: [
          {
            kind: "paragraph",
            text: "The waist belt sits above the hip bones and should not slide over them when pulled down. Leg loops take a flat hand between strap and thigh.",
          },
          {
            kind: "product",
            productSlug: "sorrel-peak-vertex-harness",
            season: "All year",
            note: "Four gear loops, adjustable leg loops.",
          },
        ],
      },
    ],
    checklist: [
      { id: "harness", label: "Harness" },
      { id: "belay", label: "Belay device and locking carabiner" },
      { id: "chalk", label: "Chalk bag" },
    ],
    productSlugs: ["sorrel-peak-vertex-harness", "sorrel-peak-dynamic-rope-60"],
  },
  {
    slug: "treating-water-on-the-trail",
    author: "Tom Okafor",
    updatedLabel: "Updated 12 Sep",
    sections: [
      {
        id: "methods",
        heading: "Filter, tablet or boil",
        blocks: [
          {
            kind: "paragraph",
            text: "Filters are fast and leave no taste but do not stop viruses. Tablets do, but need 30 minutes. Boiling works for everything and costs fuel.",
          },
          {
            kind: "product",
            productSlug: "ollvan-trail-bottle-750",
            season: "All year",
            note: "Takes a screw-on filter.",
          },
        ],
      },
    ],
    checklist: [
      { id: "filter", label: "Filter" },
      { id: "tablets", label: "Backup tablets" },
      { id: "bottle", label: "Dirty-water bottle" },
    ],
    productSlugs: ["ollvan-trail-bottle-750", "brackfell-titan-pot-900"],
  },
];

const storyContent: StoryContent[] = [
  {
    id: "s1",
    place: "High ridge route",
    region: "Northern lakes",
    dateLabel: "12 November",
    intro: "Five days, two tents and one storm on the long ridge between the northern lakes.",
    facts: { distanceKm: 78, ascentMeters: 4350, days: 5, difficulty: "Demanding" },
    blocks: [
      {
        kind: "paragraph",
        text: "We left the valley at seven with packs at 14 kg each. The first climb gains 900 metres in under four kilometres, and by the first saddle the lake below had turned from grey to deep green.",
      },
      {
        kind: "quote",
        text: "By the third night we stopped checking the forecast and started watching the clouds.",
        attribution: "Mara Lind",
      },
      {
        kind: "paragraph",
        text: "The storm arrived on day three, an hour earlier than expected. We pitched in the lee of a boulder field, narrow end into the wind, and spent the evening cooking in the vestibule.",
      },
      {
        kind: "figure",
        caption: "Camp three, pitched in the lee of the boulder field.",
        category: "tents",
      },
      {
        kind: "paragraph",
        text: "The last two days ran along the crest with views over both lakes. We came down to the road with sore knees and dry sleeping bags.",
      },
    ],
    photos: [
      { id: "p1", caption: "First saddle above the lake", category: "tents" },
      { id: "p2", caption: "Breakfast at camp two", category: "cooking" },
      { id: "p3", caption: "Ridge crest on day four", category: "climbing" },
      { id: "p4", caption: "Drying gear in the morning sun", category: "clothing" },
      { id: "p5", caption: "Water stop at the tarn", category: "water" },
      { id: "p6", caption: "Last light on the descent", category: "footwear" },
    ],
    gear: [
      {
        productSlug: "tarnwick-ridge-2-tent",
        material: "20D ripstop nylon",
        note: "Stood through the storm.",
      },
      {
        productSlug: "sorrel-peak-trek-55",
        material: "Recycled polyamide",
        note: "Carried 14 kg all day.",
      },
      {
        productSlug: "brackfell-pocket-stove",
        material: "Stainless steel",
        note: "Two meals a day.",
      },
    ],
  },
  {
    id: "s2",
    place: "Forest hut loop",
    region: "Upper valley",
    dateLabel: "3 November",
    intro: "One night at −6 °C with a pack under 9 kg.",
    facts: { distanceKm: 22, ascentMeters: 850, days: 2, difficulty: "Moderate" },
    blocks: [
      {
        kind: "paragraph",
        text: "A winter overnight starts with the sleep system. Everything else can be light; the bag and pad cannot.",
      },
      {
        kind: "quote",
        text: "Warm feet, warm night. Put your socks in the bag an hour before you sleep.",
        attribution: "Jonas Weber",
      },
    ],
    photos: [
      { id: "p1", caption: "Frost on the fly at dawn", category: "sleeping" },
      { id: "p2", caption: "Snow-melt water for tea", category: "cooking" },
    ],
    gear: [
      {
        productSlug: "tarnwick-alpine-minus-10-bag",
        material: "Responsibly sourced down",
        note: "Comfortable at −6 °C.",
      },
      { productSlug: "ollvan-air-lite-pad", material: "Recycled nylon", note: "R-value 4.2." },
    ],
  },
  {
    id: "s3",
    place: "Coastal path",
    region: "West coast",
    dateLabel: "28 October",
    intro: "Six rain shells, seven days of rain and one honest spreadsheet.",
    blocks: [
      {
        kind: "paragraph",
        text: "We wore each shell for a full day on the coastal path and weighed the base layers underneath before and after.",
      },
      {
        kind: "quote",
        text: "Breathability matters more than the waterproof rating once you walk uphill.",
        attribution: "Priya Nair",
      },
    ],
    photos: [{ id: "p1", caption: "Day five, still raining", category: "clothing" }],
    gear: [
      {
        productSlug: "brackfell-storm-shell-jacket",
        material: "3-layer recycled polyester",
        note: "Driest after seven days.",
      },
    ],
  },
  {
    id: "s4",
    place: "Repair workshop",
    region: "Lakeside store",
    dateLabel: "15 October",
    intro: "Three people, one sewing machine and about 900 repairs a year.",
    blocks: [
      {
        kind: "paragraph",
        text: "Most repairs are broken pole sections and stuck zips. Both take less than a day if the tent arrives clean and dry.",
      },
      {
        kind: "quote",
        text: "A tent that comes back to us is a tent nobody has to make again.",
        attribution: "Lea Brunner",
      },
    ],
    photos: [{ id: "p1", caption: "Pole sections waiting for new sleeves", category: "tents" }],
    gear: [
      {
        productSlug: "tarnwick-ridge-1-tent",
        material: "20D ripstop nylon",
        note: "Most repaired model this year.",
      },
      {
        productSlug: "brackfell-flat-tarp",
        material: "Silicone-coated polyester",
        note: "Patched in ten minutes.",
      },
    ],
  },
  {
    id: "s5",
    place: "Camp kitchen",
    region: "Anywhere",
    dateLabel: "2 October",
    intro: "Porridge, a one-pot pasta and hot chocolate, all from one 900 ml pot.",
    blocks: [
      {
        kind: "paragraph",
        text: "Cook the dish with the least sauce first. Wipe the pot with bread, then boil water for the next meal.",
      },
    ],
    photos: [{ id: "p1", caption: "One-pot pasta at dusk", category: "cooking" }],
    gear: [
      {
        productSlug: "brackfell-pocket-stove",
        material: "Stainless steel",
        note: "Simmers without scorching.",
      },
      { productSlug: "brackfell-titan-pot-900", material: "Titanium", note: "Holds two portions." },
    ],
  },
];

const brandContent: BrandContent[] = [
  {
    slug: "tarnwick",
    claim: "Built for the night after the long day.",
    teaser:
      "Tarnwick began in a boathouse by the northern lakes, sewing tents for the local mountain rescue team.",
    story: [
      "The first Tarnwick tents were sewn in a boathouse by the northern lakes for the local mountain rescue team, who needed shelters that stood in storms.",
      "Today the brand still tests every model on the same ridge, and keeps spare parts for each tent for ten years after it leaves the range.",
    ],
    timeline: [
      { year: 1987, text: "First tents for the mountain rescue team" },
      { year: 1995, text: "Ridge tent family launched" },
      { year: 2012, text: "Repair workshop opens" },
      { year: 2021, text: "All flies switch to recycled nylon" },
    ],
    values: { repairYears: 10, recycledShare: 0.72, fairStitch: true, ecoScore: "A" },
  },
  {
    slug: "sorrel-peak",
    claim: "Carry more, feel less.",
    teaser:
      "Sorrel Peak was founded by two climbing instructors who wanted packs that fit smaller backs.",
    story: [
      "Two climbing instructors started Sorrel Peak because the packs of the day did not fit half of their students.",
      "Every pack still has an adjustable back length, and the harnesses are tested on the home crag before they ship.",
    ],
    timeline: [
      { year: 2004, text: "First adjustable trekking pack" },
      { year: 2010, text: "Climbing harness range" },
      { year: 2019, text: "Recycled polyamide in all packs" },
    ],
    values: { repairYears: 5, recycledShare: 0.55, fairStitch: true, ecoScore: "B" },
  },
  {
    slug: "brackfell",
    claim: "For the days it rains.",
    teaser: "Brackfell makes shells, stoves and tarps for the wettest corner of the coast.",
    story: [
      "Brackfell started with a single tarp design, cut and sealed in a garage on the west coast.",
      "The range grew into shells and stoves, all tested in the same week of autumn rain every year.",
    ],
    timeline: [
      { year: 1999, text: "Flat tarp, the first product" },
      { year: 2008, text: "Storm shell jacket" },
      { year: 2016, text: "Pocket stove" },
    ],
    values: { repairYears: 5, recycledShare: 0.6, fairStitch: false, ecoScore: "B" },
  },
  {
    slug: "hollin",
    claim: "Natural fibres, family weekends.",
    teaser: "Hollin knits merino and grows its family tent range from one campsite by the river.",
    story: [
      "Hollin began as a small knitwear maker and added family tents when its founders could not find one tall enough to stand in.",
    ],
    timeline: [
      { year: 2011, text: "Merino base layers" },
      { year: 2018, text: "Basecamp family tent" },
    ],
    values: { repairYears: 3, recycledShare: 0.4, fairStitch: true, ecoScore: "C" },
  },
  {
    slug: "ollvan",
    claim: "Light gear for fast days.",
    teaser: "Ollvan designs the lightest version of whatever you already carry.",
    story: [
      "Ollvan was founded by trail runners who cut the labels out of their gear to save weight.",
    ],
    timeline: [
      { year: 2016, text: "Flow running vest" },
      { year: 2020, text: "Air Lite sleeping pad" },
    ],
    values: { repairYears: 2, recycledShare: 0.5, fairStitch: false, ecoScore: "B" },
  },
];

export const clubLevels: ClubLevel[] = [
  {
    id: "trail",
    name: "Trail",
    threshold: 0,
    pointsPerEuro: 1,
    benefits: ["1 point per euro", "Member prices on selected gear", "Birthday voucher"],
  },
  {
    id: "summit",
    name: "Summit",
    threshold: 50000,
    pointsPerEuro: 1.5,
    benefits: [
      "1.5 points per euro",
      "Free delivery on every order",
      "100-day returns",
      "Early access to sales",
    ],
  },
  {
    id: "expedition",
    name: "Expedition",
    threshold: 150000,
    pointsPerEuro: 2,
    benefits: [
      "2 points per euro",
      "Free repairs in our workshop",
      "Free rental weekend each year",
      "Invitations to store events",
    ],
  },
];

/** Points needed for one €10 voucher. */
export const pointsPerVoucher = 500;

export const clubFaq = [
  {
    id: "cost",
    question: "Does the club cost anything?",
    answer: "No. Membership is free and you can leave at any time in your account settings.",
  },
  {
    id: "expiry",
    question: "Do points expire?",
    answer: "Points stay valid for 24 months after the purchase that earned them.",
  },
  {
    id: "level",
    question: "How is my level worked out?",
    answer:
      "We add up what you spent in the last 12 months, online and in our stores. Returns are taken off.",
  },
  {
    id: "store",
    question: "Can I collect points in a store?",
    answer:
      "Yes. Show the club card in the app at the till, or give the email address of your account.",
  },
];

export function getAuthor(name: string): Author | undefined {
  return authors.find((author) => author.name === name);
}

export function getGuideContent(slug: string): GuideContent | undefined {
  return guideContent.find((content) => content.slug === slug);
}

export function getStoryContent(id: string): StoryContent | undefined {
  return storyContent.find((content) => content.id === id);
}

export function getBrandContent(slug: string): BrandContent | undefined {
  return brandContent.find((content) => content.slug === slug);
}

export function getClubLevel(yearlySpend: number): ClubLevel {
  return (
    [...clubLevels].reverse().find((level) => yearlySpend >= level.threshold) ?? clubLevels[0]!
  );
}
