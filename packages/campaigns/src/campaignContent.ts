import { type CategoryId, formatWeight, type Product, products } from "@example/data";

export const saleEndsAt = "2026-12-31T23:00:00Z";

export type DailyDeal = {
  productSlug: string;
  dealPrice: number;
  endsAt: string;
  allocated: number;
  sold: number;
  pitch: string;
};

export const dealOfTheDay: DailyDeal = {
  productSlug: "tarnwick-alpine-minus-10-bag",
  dealPrice: 29900,
  endsAt: "2026-12-19T23:00:00Z",
  allocated: 60,
  sold: 41,
  pitch: "Rated to −10 °C with 750 fill power down, packs to the size of a loaf of bread.",
};

export function getDealProducts(category?: CategoryId): Product[] {
  return products.filter(
    (product) =>
      product.previousPrice !== undefined && (!category || product.category === category),
  );
}

export type GiftCardMotif = "mountain" | "tent" | "compass" | "star";

export type CardDesign = {
  id: string;
  name: string;
  motif: GiftCardMotif;
  tone: "forest" | "dusk" | "snow" | "ember";
  occasion: string;
};

export const giftCardDesigns: CardDesign[] = [
  { id: "summit", name: "Summit", motif: "mountain", tone: "forest", occasion: "Any occasion" },
  { id: "first-camp", name: "First camp", motif: "tent", tone: "dusk", occasion: "Birthday" },
  { id: "true-north", name: "True north", motif: "compass", tone: "snow", occasion: "Thank you" },
  { id: "winter-sky", name: "Winter sky", motif: "star", tone: "ember", occasion: "Holidays" },
];

export const giftCardAmounts = [2500, 5000, 10000, 15000, 25000];
export const giftCardMinAmount = 1000;
export const giftCardMaxAmount = 50000;

export const giftCardFaq = [
  {
    id: "validity",
    question: "How long is a gift card valid?",
    answer: "Three years from the day of purchase. The balance carries over between orders.",
  },
  {
    id: "where",
    question: "Where can I use it?",
    answer: "Online and in every Cairnline Outdoor store, also for rentals and repairs.",
  },
  {
    id: "delivery",
    question: "How does the recipient get the card?",
    answer:
      "By email on the date you choose, or printed on recycled card stock in the post within two working days.",
  },
  {
    id: "combine",
    question: "Can I pay with several gift cards?",
    answer: "Yes, up to five per order. Any rest can be paid with another payment method.",
  },
];

export type CompareSpecRow = {
  id: string;
  label: string;
  value: (product: Product) => string;
};

export const compareSpecRows: CompareSpecRow[] = [
  { id: "brand", label: "Brand", value: (product) => product.brand },
  { id: "type", label: "Type", value: (product) => product.subcategory },
  { id: "weight", label: "Weight", value: (product) => formatWeight(product.weightGrams) },
  { id: "colours", label: "Colours", value: (product) => product.colors.join(", ") },
  {
    id: "delivery",
    label: "Delivery",
    value: (product) =>
      product.deliveryDays === 1 ? "Tomorrow" : `In ${product.deliveryDays} working days`,
  },
  {
    id: "stock",
    label: "Availability",
    value: (product) => (product.stock === 0 ? "Sold out" : "In stock"),
  },
];

const warrantyYearsByBrand: Record<string, number> = {
  Tarnwick: 5,
  "Sorrel Peak": 3,
  Brackfell: 3,
  Hollin: 2,
  Ollvan: 2,
};

export function getWarrantyYears(product: Product): number {
  return warrantyYearsByBrand[product.brand] ?? 2;
}

export function getEcoScore(product: Product): "A" | "B" | "C" | "D" | "E" {
  if (product.tags.includes("eco")) {
    return "A";
  }
  return product.weightGrams < 1000 ? "B" : product.weightGrams < 5000 ? "C" : "D";
}

export type ArrivalWeek = { id: string; label: string; productSlugs: string[] };

export const arrivalWeeks: ArrivalWeek[] = [
  {
    id: "week-51",
    label: "Arrived this week",
    productSlugs: ["hollin-squeeze-filter", "hollin-camp-mug", "ollvan-scout-14-kids"],
  },
  {
    id: "week-50",
    label: "Last week",
    productSlugs: ["hollin-basecamp-6-tent", "brackfell-loft-down-jacket", "ollvan-air-lite-pad"],
  },
  {
    id: "week-49",
    label: "Two weeks ago",
    productSlugs: ["sorrel-peak-dynamic-rope-60", "hollin-grid-fleece", "ollvan-dash-trail-runner"],
  },
];

export const popularPages = [
  { href: "/deals", label: "Deals", description: "This week's prices on tents, packs and down." },
  { href: "/new", label: "New arrivals", description: "What came in this season." },
  { href: "/stores", label: "Stores", description: "Opening hours and workshops near you." },
  { href: "/help", label: "Help", description: "Delivery, returns and warranty." },
  { href: "/gift-cards", label: "Gift cards", description: "From €10, by email or post." },
];
