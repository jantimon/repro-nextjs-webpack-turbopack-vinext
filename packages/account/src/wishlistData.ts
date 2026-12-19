import { getProduct, type Product } from "@example/data";

export type SavedDetails = {
  /** Price in cents on the day the item was saved. */
  savedPrice: number;
  /** ISO date, e.g. "2026-10-04". */
  savedOn: string;
  color: string;
  size?: string;
  material: string;
  note?: string;
};

export type TripList = {
  id: string;
  name: string;
  description: string;
  productSlugs: string[];
};

export type WishlistSort = "added" | "priceAsc" | "priceDesc" | "priceDrop";

export const wishlistSortOptions: { value: WishlistSort; label: string }[] = [
  { value: "added", label: "Recently saved" },
  { value: "priceAsc", label: "Price, low to high" },
  { value: "priceDesc", label: "Price, high to low" },
  { value: "priceDrop", label: "Biggest price drop" },
];

const savedDetails: Record<string, SavedDetails> = {
  "tarnwick-ridge-2-tent": {
    savedPrice: 39900,
    savedOn: "2026-09-12",
    color: "Moss",
    material: "20D ripstop nylon",
    note: "Compare with the Ridge 1 before the Tavren coast trip",
  },
  "brackfell-loft-down-jacket": {
    savedPrice: 32900,
    savedOn: "2026-10-02",
    color: "Navy",
    size: "M",
    material: "800 fill down",
    note: "Size M for Ben, he is between M and L",
  },
  "ollvan-air-lite-pad": {
    savedPrice: 15900,
    savedOn: "2026-10-20",
    color: "Sun",
    material: "30D nylon",
  },
  "tarnwick-summit-mid-boot": {
    savedPrice: 21900,
    savedOn: "2026-11-03",
    color: "Brown",
    size: "43",
    material: "Nubuck leather",
    note: "Try on in the store first",
  },
  "hollin-merino-150-tee": {
    savedPrice: 6900,
    savedOn: "2026-11-15",
    color: "Sage",
    size: "S",
    material: "Merino wool",
  },
  "hollin-squeeze-filter": {
    savedPrice: 3900,
    savedOn: "2026-11-28",
    color: "Blue",
    material: "Hollow fibre",
  },
};

export const tripLists: TripList[] = [
  {
    id: "lofoten",
    name: "Tavren coast in July",
    description: "Ten days of hut-to-hut hiking with two nights in the tent.",
    productSlugs: ["tarnwick-ridge-2-tent", "ollvan-air-lite-pad", "hollin-squeeze-filter"],
  },
  {
    id: "christmas",
    name: "Christmas presents",
    description: "Ideas for the family. Keep it under €300 per person.",
    productSlugs: ["brackfell-loft-down-jacket", "hollin-merino-150-tee"],
  },
];

export function getSavedDetails(product: Product): SavedDetails {
  return (
    savedDetails[product.slug] ?? {
      savedPrice: product.price,
      savedOn: "2026-12-01",
      color: product.colors[0] ?? "",
      material: product.subcategory,
    }
  );
}

export function getPriceDrop(product: Product): number {
  return Math.max(0, getSavedDetails(product).savedPrice - product.price);
}

export function getSavedProducts(productSlugs: string[]): Product[] {
  return productSlugs.flatMap((slug) => {
    const product = getProduct(slug);
    return product ? [product] : [];
  });
}

export function sortSavedProducts(items: Product[], sort: WishlistSort): Product[] {
  const sorted = [...items];
  switch (sort) {
    case "priceAsc":
      return sorted.sort((first, second) => first.price - second.price);
    case "priceDesc":
      return sorted.sort((first, second) => second.price - first.price);
    case "priceDrop":
      return sorted.sort((first, second) => getPriceDrop(second) - getPriceDrop(first));
    default:
      return sorted.reverse();
  }
}
