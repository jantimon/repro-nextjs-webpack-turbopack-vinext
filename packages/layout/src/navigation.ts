import { type CategoryId, categories } from "@example/data";

export type NavLink = {
  label: string;
  href: string;
  isNew?: boolean;
  isOverview?: boolean;
};

export type NavColumn = {
  title: string;
  links: NavLink[];
};

export type NavPromo =
  { kind: "deal"; title: string; endsAt: string } | { kind: "guide"; guideSlug: string };

export type NavEntry = {
  id: CategoryId;
  label: string;
  href: string;
  columns: NavColumn[];
  brands: string[];
  promo: NavPromo;
};

export type NavTopic = {
  label: string;
  links: NavLink[];
};

const listHref = (id: CategoryId, subcategory?: string) =>
  subcategory ? `/list/${id}?sub=${encodeURIComponent(subcategory)}` : `/list/${id}`;

const extraColumns: Partial<Record<CategoryId, NavColumn>> = {
  tents: {
    title: "Accessories",
    links: [
      { label: "Footprints", href: "/search?q=footprint" },
      { label: "Pegs & guylines", href: "/search?q=pegs" },
      { label: "Repair kits", href: "/search?q=repair", isNew: true },
    ],
  },
  clothing: {
    title: "By fit",
    links: [
      { label: "Women", href: "/search?q=women" },
      { label: "Men", href: "/search?q=men" },
      { label: "Kids", href: "/search?q=kids", isNew: true },
    ],
  },
  footwear: {
    title: "Care",
    links: [
      { label: "Insoles", href: "/search?q=insoles" },
      { label: "Wax & proofing", href: "/search?q=wax" },
      { label: "Laces", href: "/search?q=laces" },
    ],
  },
};

const brandsByCategory: Record<CategoryId, string[]> = {
  tents: ["Tarnwick", "Hollin", "Brackfell"],
  backpacks: ["Sorrel Peak", "Ollvan"],
  clothing: ["Brackfell", "Hollin"],
  footwear: ["Tarnwick", "Ollvan", "Sorrel Peak"],
  cooking: ["Brackfell", "Hollin"],
  sleeping: ["Tarnwick", "Ollvan"],
  climbing: ["Sorrel Peak"],
  water: ["Ollvan", "Hollin"],
};

const promos: Record<CategoryId, NavPromo> = {
  tents: { kind: "deal", title: "Tent week", endsAt: "2026-12-24T23:00:00Z" },
  backpacks: { kind: "guide", guideSlug: "fitting-a-trekking-pack" },
  clothing: { kind: "deal", title: "Winter layers", endsAt: "2026-12-31T23:00:00Z" },
  footwear: { kind: "guide", guideSlug: "breaking-in-hiking-boots" },
  cooking: { kind: "guide", guideSlug: "cooking-on-a-gas-canister-stove" },
  sleeping: { kind: "guide", guideSlug: "sleeping-bag-temperature-ratings" },
  climbing: { kind: "guide", guideSlug: "first-climbing-harness" },
  water: { kind: "guide", guideSlug: "treating-water-on-the-trail" },
};

export const navigation: NavEntry[] = categories.map((category) => {
  const extra = extraColumns[category.id];
  const main: NavColumn = {
    title: category.name,
    links: [
      ...category.subcategories.map((subcategory) => ({
        label: subcategory,
        href: listHref(category.id, subcategory),
      })),
      {
        label: `All ${category.name.toLowerCase()}`,
        href: listHref(category.id),
        isOverview: true,
      },
    ],
  };
  return {
    id: category.id,
    label: category.name,
    href: listHref(category.id),
    columns: extra ? [main, extra] : [main],
    brands: brandsByCategory[category.id],
    promo: promos[category.id],
  };
});

export const activityTopics: NavTopic[] = [
  {
    label: "Hiking",
    links: [
      { label: "Day hikes", href: "/search?q=daypack" },
      { label: "Hut to hut", href: "/search?q=trekking" },
      { label: "Fastpacking", href: "/search?q=light", isNew: true },
    ],
  },
  {
    label: "Camping",
    links: [
      { label: "Family camping", href: "/list/tents?sub=Family%20tents" },
      { label: "Wild camping", href: "/list/tents?sub=Bivy%20bags" },
      { label: "Camp kitchen", href: "/list/cooking" },
    ],
  },
  {
    label: "Climbing",
    links: [
      { label: "Indoor", href: "/list/climbing?sub=Chalk%20bags" },
      { label: "Sport climbing", href: "/list/climbing?sub=Ropes" },
    ],
  },
];

export const seasonTopics: NavTopic[] = [
  {
    label: "Winter",
    links: [
      { label: "Insulated jackets", href: "/list/clothing?sub=Insulated%20jackets" },
      { label: "Four-season bags", href: "/list/sleeping?sub=Sleeping%20bags" },
      { label: "Base layers", href: "/list/clothing?sub=Base%20layers" },
    ],
  },
  {
    label: "Summer",
    links: [
      { label: "Trail runners", href: "/list/footwear?sub=Trail%20runners" },
      { label: "Water filters", href: "/list/water?sub=Filters" },
      { label: "Tarps", href: "/list/tents?sub=Tarps" },
    ],
  },
];

export function getNavEntry(id: CategoryId): NavEntry | undefined {
  return navigation.find((entry) => entry.id === id);
}
