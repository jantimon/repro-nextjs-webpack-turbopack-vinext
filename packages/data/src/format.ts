const priceFormat = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
});

/** Formats a price given in cents, e.g. 12990 → "€129.90". */
export function formatPrice(cents: number): string {
  return priceFormat.format(cents / 100);
}

/** Whole percent saved, e.g. 20 for 12000 → 9600. */
export function discountPercent(price: number, previousPrice: number): number {
  return Math.round(((previousPrice - price) / previousPrice) * 100);
}

export function formatWeight(grams: number): string {
  return grams >= 1000 ? `${(grams / 1000).toFixed(2)} kg` : `${grams} g`;
}

export function pluralize(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}
