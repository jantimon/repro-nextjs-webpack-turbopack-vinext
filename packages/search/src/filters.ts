import { formatPrice, type Product } from "@example/data";

export type SortOrder = "relevance" | "price-asc" | "price-desc" | "rating" | "newest";

export type ListingView = "grid" | "list";

export type FilterState = {
  subcategories: string[];
  brands: string[];
  colors: string[];
  minRating: number;
  /** Price range in cents, or null for any price. */
  price: [number, number] | null;
  inStockOnly: boolean;
};

export type FilterOption = { value: string; label: string; count: number };

export type ActiveFilter = {
  id: string;
  label: string;
  remove: (filters: FilterState) => FilterState;
};

export const PAGE_SIZE = 12;

export const emptyFilters: FilterState = {
  subcategories: [],
  brands: [],
  colors: [],
  minRating: 0,
  price: null,
  inStockOnly: false,
};

export const sortOptions: { value: SortOrder; label: string }[] = [
  { value: "relevance", label: "Most relevant" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Best rated" },
  { value: "newest", label: "Newest first" },
];

export const ratingSteps = [4.5, 4, 3.5];

export const swatches: Record<string, string> = {
  Black: "var(--palette-stone-900)",
  Blue: "var(--palette-sky-500)",
  Brown: "var(--palette-ember-800)",
  Charcoal: "var(--palette-stone-700)",
  Clear: "var(--palette-stone-0)",
  Coral: "var(--palette-berry-300)",
  Ember: "var(--palette-ember-500)",
  Grey: "var(--palette-stone-400)",
  Ink: "var(--palette-stone-800)",
  Lime: "var(--palette-sun-300)",
  Moss: "var(--palette-pine-600)",
  Navy: "var(--palette-sky-700)",
  Oat: "var(--palette-sun-50)",
  Olive: "var(--palette-pine-700)",
  Orange: "var(--palette-ember-400)",
  Rust: "var(--palette-ember-700)",
  Sage: "var(--palette-pine-300)",
  Sand: "var(--palette-sun-100)",
  Silver: "var(--palette-stone-100)",
  Sky: "var(--palette-sky-300)",
  Slate: "var(--palette-stone-600)",
  Smoke: "var(--palette-stone-300)",
  Stone: "var(--palette-stone-200)",
  Sun: "var(--palette-sun-500)",
  Teal: "var(--palette-pine-400)",
  Titanium: "var(--palette-stone-500)",
};

export function toggleValue(values: string[], value: string): string[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

export function applyFilters(products: Product[], filters: FilterState): Product[] {
  return products.filter((product) => {
    if (filters.subcategories.length > 0 && !filters.subcategories.includes(product.subcategory)) {
      return false;
    }
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }
    if (
      filters.colors.length > 0 &&
      !product.colors.some((color) => filters.colors.includes(color))
    ) {
      return false;
    }
    if (product.rating < filters.minRating) {
      return false;
    }
    if (filters.price && (product.price < filters.price[0] || product.price > filters.price[1])) {
      return false;
    }
    return !(filters.inStockOnly && product.stock === 0);
  });
}

export function sortProducts(products: Product[], order: SortOrder): Product[] {
  const sorted = [...products];
  switch (order) {
    case "price-asc":
      return sorted.sort((first, second) => first.price - second.price);
    case "price-desc":
      return sorted.sort((first, second) => second.price - first.price);
    case "rating":
      return sorted.sort((first, second) => second.rating - first.rating);
    case "newest":
      return sorted.sort(
        (first, second) => Number(second.tags.includes("new")) - Number(first.tags.includes("new")),
      );
    case "relevance":
      return sorted;
  }
}

export function getOptions(
  products: Product[],
  pick: (product: Product) => string | string[],
): FilterOption[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    for (const value of [pick(product)].flat()) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((first, second) => second.count - first.count || first.label.localeCompare(second.label));
}

/** Lowest and highest price, rounded out to whole ten euros. */
export function getPriceBounds(products: Product[]): [number, number] {
  if (products.length === 0) {
    return [0, 0];
  }
  const prices = products.map((product) => product.price);
  return [
    Math.floor(Math.min(...prices) / 1000) * 1000,
    Math.ceil(Math.max(...prices) / 1000) * 1000,
  ];
}

export function getActiveFilters(filters: FilterState): ActiveFilter[] {
  const fromList = (key: "subcategories" | "brands" | "colors") =>
    filters[key].map((value) => ({
      id: `${key}:${value}`,
      label: value,
      remove: (current: FilterState) => ({ ...current, [key]: toggleValue(current[key], value) }),
    }));

  const active = [...fromList("subcategories"), ...fromList("brands"), ...fromList("colors")];
  if (filters.minRating > 0) {
    active.push({
      id: "rating",
      label: `${filters.minRating}+ stars`,
      remove: (current) => ({ ...current, minRating: 0 }),
    });
  }
  if (filters.price) {
    active.push({
      id: "price",
      label: `${formatPrice(filters.price[0])} – ${formatPrice(filters.price[1])}`,
      remove: (current) => ({ ...current, price: null }),
    });
  }
  if (filters.inStockOnly) {
    active.push({
      id: "stock",
      label: "In stock",
      remove: (current) => ({ ...current, inStockOnly: false }),
    });
  }
  return active;
}
