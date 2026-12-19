import { brands, type Brand } from "@example/data";

export const trendingQueries = [
  "rain jacket",
  "2 person tent",
  "down sleeping bag",
  "trail runners",
  "water filter",
  "canister stove",
];

const relatedQueries: Record<string, string[]> = {
  tent: ["backpacking tent", "family tent", "tarp", "tent footprint", "bivy bag"],
  jacket: ["rain jacket", "insulated jacket", "fleece", "softshell"],
  boot: ["hiking boots", "trail runners", "gaiters", "boot wax"],
  pack: ["daypack", "trekking pack", "rain cover", "hydration pack"],
  stove: ["canister stove", "gas canister", "cook set", "windscreen"],
  sleeping: ["sleeping bag", "sleeping pad", "pillow", "bag liner"],
  rope: ["climbing rope", "harness", "belay device", "rope bag"],
  water: ["water filter", "bottle", "dry bag", "purification tablets"],
};

const spellingFixes: Record<string, string> = {
  tnet: "tent",
  tant: "tent",
  backpak: "backpack",
  "sleping bag": "sleeping bag",
  "rian jacket": "rain jacket",
  stvoe: "stove",
  harnes: "harness",
  karabiner: "carabiner",
  filtre: "filter",
};

const suggestionPool = [
  "tent",
  "tent footprint",
  "tarp",
  "trail runners",
  "trail daypack",
  "trekking pack",
  "trekking poles",
  "rain jacket",
  "rain trousers",
  "down jacket",
  "down sleeping bag",
  "sleeping pad",
  "stove",
  "stove windscreen",
  "harness",
  "helmet",
  "hiking boots",
  "fleece",
  "filter",
  "bottle",
];

export const searchTips = [
  "Check the spelling, or try a shorter word: “tent” instead of “tents for two people”.",
  "Search for the product type rather than a model name.",
  "Use a brand name such as Tarnwick or Ollvan to see the whole range.",
  "Type a town to find the store nearest to you.",
];

export type StoreHours =
  { day: string; opens: string; closes: string } | { day: string; closed: true };

export type Store = {
  id: string;
  town: string;
  name: string;
  address: string;
  phone: string;
  /** Monday first. */
  hours: StoreHours[];
};

const weekdays = (opens: string, closes: string, saturdayCloses: string): StoreHours[] => [
  { day: "Monday", opens, closes },
  { day: "Tuesday", opens, closes },
  { day: "Wednesday", opens, closes },
  { day: "Thursday", opens, closes },
  { day: "Friday", opens, closes },
  { day: "Saturday", opens, closes: saturdayCloses },
  { day: "Sunday", closed: true },
];

export const stores: Store[] = [
  {
    id: "brindlewick",
    town: "Brindlewick",
    name: "Cairnline Brindlewick",
    address: "14 Mill Lane, Brindlewick",
    phone: "0555 960 114",
    hours: weekdays("09:00", "18:30", "17:00"),
  },
  {
    id: "quillmoor",
    town: "Quillmoor",
    name: "Cairnline Quillmoor",
    address: "Unit 3, Quarry Yard, Quillmoor",
    phone: "0555 960 287",
    hours: weekdays("10:00", "19:00", "18:00"),
  },
  {
    id: "tollby",
    town: "Tollby",
    name: "Cairnline Tollby",
    address: "2 Harbour Street, Tollby",
    phone: "0555 960 352",
    hours: weekdays("09:30", "18:00", "16:00"),
  },
];

/** When the current weekly deal ends; shown on products tagged "sale". */
export const weeklyDealEndsAt = "2026-12-20T22:59:00Z";

function normalize(query: string): string {
  return query.trim().toLowerCase();
}

export function getRelatedQueries(query: string): string[] {
  const text = normalize(query);
  const match = Object.entries(relatedQueries).find(([word]) => text.includes(word));
  return (match ? match[1] : trendingQueries).filter((related) => related !== text).slice(0, 5);
}

export function getSpellingFix(query: string): string | undefined {
  return spellingFixes[normalize(query)];
}

export function getQuerySuggestions(query: string, limit = 6): string[] {
  const text = normalize(query);
  if (!text) {
    return [];
  }
  return suggestionPool.filter((suggestion) => suggestion.includes(text)).slice(0, limit);
}

export function findBrand(query: string): Brand | undefined {
  const text = normalize(query);
  return brands.find((brand) => brand.name.toLowerCase() === text || brand.slug === text);
}

export function findStore(query: string): Store | undefined {
  const text = normalize(query);
  return stores.find((store) => store.town.toLowerCase() === text);
}
