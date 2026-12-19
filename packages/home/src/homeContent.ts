import type { CategoryId } from "@example/data";

export type HeroSlide = {
  id: string;
  eyebrow: string;
  headline: string;
  text: string;
  tone: "dusk" | "forest" | "snow";
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export const heroSlides: HeroSlide[] = [
  {
    id: "winter-layers",
    eyebrow: "Winter 2026",
    headline: "Warm layers for short days",
    text: "Down, fleece and merino from Hollin and Brackfell. Up to 25% off until New Year.",
    tone: "dusk",
    primary: { label: "Shop winter layers", href: "/list/clothing" },
    secondary: { label: "Layering guide", href: "/search?q=layering" },
  },
  {
    id: "sleep-warm",
    eyebrow: "Sleep systems",
    headline: "A warm night at minus ten",
    text: "Bags, pads and liners that work together. Free fitting advice in every store.",
    tone: "snow",
    primary: { label: "Sleeping bags", href: "/list/sleeping" },
  },
  {
    id: "repair",
    eyebrow: "Repair before replace",
    headline: "Bring your old gear back to the trail",
    text: "Zips, seams and soles fixed in our workshops, most within ten days.",
    tone: "forest",
    primary: { label: "Book a repair", href: "/help/repairs" },
    secondary: { label: "Find a store", href: "/stores" },
  },
];

export type Activity = {
  id: "hiking" | "camping" | "trail-running" | "climbing";
  label: string;
  tip: string;
  productSlugs: string[];
};

export const activities: Activity[] = [
  {
    id: "hiking",
    label: "Hiking",
    tip: "Break in new boots on short walks first, and pack a shell even when the forecast is dry.",
    productSlugs: [
      "tarnwick-summit-mid-boot",
      "sorrel-peak-trail-28",
      "brackfell-storm-shell-jacket",
    ],
  },
  {
    id: "camping",
    label: "Camping",
    tip: "Pitch the tent once at home. It is easier to learn the poles in daylight than at the campsite.",
    productSlugs: ["tarnwick-ridge-2-tent", "brackfell-pocket-stove", "ollvan-air-lite-pad"],
  },
  {
    id: "trail-running",
    label: "Trail running",
    tip: "Carry at least half a litre per hour and a light layer for the descent.",
    productSlugs: ["ollvan-dash-trail-runner", "ollvan-flow-12", "ollvan-trail-bottle-750"],
  },
  {
    id: "climbing",
    label: "Climbing",
    tip: "Check your harness buckles and your partner's knot before every route.",
    productSlugs: [
      "sorrel-peak-vertex-harness",
      "sorrel-peak-dynamic-rope-60",
      "sorrel-peak-scramble-approach",
    ],
  },
];

export const seasonPickSlugs = [
  "brackfell-loft-down-jacket",
  "hollin-grid-fleece",
  "hollin-merino-150-tee",
  "tarnwick-alpine-minus-10-bag",
  "hollin-camp-mug",
  "brackfell-titan-pot-900",
];

export type CustomerPhoto = {
  id: string;
  author: string;
  place: string;
  caption: string;
  orientation: "portrait" | "landscape" | "square";
};

export const communityPhotos: CustomerPhoto[] = [
  {
    id: "c1",
    author: "Mara L.",
    place: "High ridge route",
    caption: "Third morning, first clear sky.",
    orientation: "portrait",
  },
  {
    id: "c2",
    author: "Jonas K.",
    place: "Lake camp",
    caption: "The Ridge 2 held up in a night of wind.",
    orientation: "landscape",
  },
  {
    id: "c3",
    author: "Priya S.",
    place: "Limestone crag",
    caption: "New rope, old project.",
    orientation: "square",
  },
  {
    id: "c4",
    author: "Tom & Ella",
    place: "Valley campsite",
    caption: "First trip with the kids' packs.",
    orientation: "portrait",
  },
  {
    id: "c5",
    author: "Aiko M.",
    place: "Hut to hut, day 4",
    caption: "Coffee from the pocket stove.",
    orientation: "square",
  },
  {
    id: "c6",
    author: "Ruben D.",
    place: "Forest loop",
    caption: "Twenty kilometres in the trail runners.",
    orientation: "landscape",
  },
];

export type WeatherRegion = {
  id: string;
  name: string;
  forecast: string;
  tip: string;
  severe: boolean;
};

export const weatherRegions: WeatherRegion[] = [
  {
    id: "lakes",
    name: "Lake country",
    forecast: "4 °C, showers",
    tip: "Pack a hard shell and keep a dry bag for your spare layer.",
    severe: false,
  },
  {
    id: "alps",
    name: "High mountains",
    forecast: "−9 °C, strong wind above 2,000 m",
    tip: "Wind chill feels like −20 °C. Bring mitts, a balaclava and a four-season bag.",
    severe: true,
  },
  {
    id: "coast",
    name: "Coast",
    forecast: "9 °C, dry and bright",
    tip: "A fleece and a light wind jacket are enough. Sun cream still helps in winter.",
    severe: false,
  },
  {
    id: "forest",
    name: "Forest hills",
    forecast: "1 °C, fog in the morning",
    tip: "Trails stay muddy: gaiters and boots with a deep tread make the day easier.",
    severe: false,
  },
];

export type GearFinderQuestion = {
  id: "activity" | "nights" | "season";
  question: string;
  options: { value: string; label: string }[];
};

export const gearFinderQuestions: GearFinderQuestion[] = [
  {
    id: "activity",
    question: "What are you planning?",
    options: [
      { value: "hike", label: "Day hike" },
      { value: "trek", label: "Multi-day trek" },
      { value: "camp", label: "Car camping" },
    ],
  },
  {
    id: "nights",
    question: "How many nights outside?",
    options: [
      { value: "0", label: "None" },
      { value: "1-2", label: "One or two" },
      { value: "3+", label: "Three or more" },
    ],
  },
  {
    id: "season",
    question: "When are you going?",
    options: [
      { value: "summer", label: "Summer" },
      { value: "shoulder", label: "Spring or autumn" },
      { value: "winter", label: "Winter" },
    ],
  },
];

export function recommendCategory(answers: Record<string, string>): CategoryId {
  if (answers.nights === "0") {
    return answers.season === "winter" ? "clothing" : "footwear";
  }
  if (answers.activity === "camp") {
    return "tents";
  }
  return answers.season === "winter" ? "sleeping" : "backpacks";
}
