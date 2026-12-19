import type { Category, CategoryId } from "./types";

export const categories: Category[] = [
  {
    id: "tents",
    name: "Tents",
    description: "Shelters for solo trips, family weekends and high camps.",
    subcategories: ["Backpacking tents", "Family tents", "Tarps", "Bivy bags"],
  },
  {
    id: "backpacks",
    name: "Backpacks",
    description: "Daypacks to expedition packs, fitted in store or online.",
    subcategories: ["Daypacks", "Trekking packs", "Hydration packs", "Kids' packs"],
  },
  {
    id: "clothing",
    name: "Clothing",
    description: "Layers for wind, rain and cold.",
    subcategories: ["Rain jackets", "Insulated jackets", "Fleece", "Base layers", "Trousers"],
  },
  {
    id: "footwear",
    name: "Footwear",
    description: "Boots and shoes for trail, rock and snow.",
    subcategories: ["Hiking boots", "Trail runners", "Approach shoes", "Sandals"],
  },
  {
    id: "cooking",
    name: "Camp kitchen",
    description: "Stoves, pots and everything for a hot meal outside.",
    subcategories: ["Stoves", "Cookware", "Mugs & cups", "Food storage"],
  },
  {
    id: "sleeping",
    name: "Sleeping",
    description: "Bags, pads and pillows for a warm night.",
    subcategories: ["Sleeping bags", "Sleeping pads", "Pillows", "Liners"],
  },
  {
    id: "climbing",
    name: "Climbing",
    description: "Harnesses, ropes and hardware.",
    subcategories: ["Harnesses", "Ropes", "Carabiners", "Helmets", "Chalk bags"],
  },
  {
    id: "water",
    name: "Water",
    description: "Bottles, filters and dry bags.",
    subcategories: ["Bottles", "Filters", "Dry bags"],
  },
];

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function isCategoryId(id: string): id is CategoryId {
  return categories.some((category) => category.id === id);
}
