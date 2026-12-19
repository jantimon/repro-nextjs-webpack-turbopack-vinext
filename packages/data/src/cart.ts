export type CartLine = {
  productSlug: string;
  quantity: number;
  color: string;
};

// The cart a visitor starts with, so the cart page and mini cart have content.
export const initialCart: CartLine[] = [
  { productSlug: "tarnwick-ridge-2-tent", quantity: 1, color: "Moss" },
  { productSlug: "sorrel-peak-trail-28", quantity: 1, color: "Rust" },
  { productSlug: "brackfell-pocket-stove", quantity: 2, color: "Silver" },
  { productSlug: "ollvan-trail-bottle-750", quantity: 3, color: "Smoke" },
];
