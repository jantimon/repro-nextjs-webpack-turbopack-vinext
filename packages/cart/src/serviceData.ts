import { type CartLine, type CategoryId, getProduct, type Product } from "@example/data";

/** Orders from this subtotal (in cents) ship for free. */
export const freeDeliveryFrom = 5000;
export const standardDeliveryFee = 590;
export const expressDeliveryFee = 1290;

export type CartItem = CartLine & { product: Product };

export function getCartItems(lines: CartLine[]): CartItem[] {
  return lines.flatMap((line) => {
    const product = getProduct(line.productSlug);
    return product ? [{ ...line, product }] : [];
  });
}

export function getCartSubtotal(lines: CartLine[]): number {
  return getCartItems(lines).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function getDeliveryFee(subtotal: number): number {
  return subtotal >= freeDeliveryFrom ? 0 : standardDeliveryFee;
}

export type ServiceAddon = {
  id: string;
  name: string;
  description: string;
  price: number;
  categories: CategoryId[];
};

export const serviceAddons: ServiceAddon[] = [
  {
    id: "repair-plan",
    name: "Repair plan, 3 years",
    description: "Free repairs of seams, zips and poles in our workshop, including return postage.",
    price: 2900,
    categories: ["tents", "backpacks", "clothing", "sleeping"],
  },
  {
    id: "reproofing",
    name: "Waterproofing service",
    description: "We wash and re-proof the outer fabric once a year. Drop off in any store.",
    price: 1900,
    categories: ["tents", "clothing"],
  },
  {
    id: "seam-sealing",
    name: "Seam sealing before delivery",
    description: "Our workshop seals all fly seams, so the tent is ready for the first rain.",
    price: 3500,
    categories: ["tents"],
  },
  {
    id: "boot-fitting",
    name: "Boot fitting and insoles",
    description: "Foot scan and heat-moulded insoles at your nearest store.",
    price: 3900,
    categories: ["footwear"],
  },
  {
    id: "resoling",
    name: "Resoling voucher",
    description: "One resole with a matching sole unit when the tread wears down.",
    price: 4500,
    categories: ["footwear"],
  },
  {
    id: "rope-check",
    name: "Annual rope and harness check",
    description: "A certified instructor inspects your gear and logs the result.",
    price: 1500,
    categories: ["climbing"],
  },
  {
    id: "gas-starter",
    name: "Starter gas cartridge",
    description: "One 230 g cartridge, ready to collect in store (cannot be shipped).",
    price: 690,
    categories: ["cooking"],
  },
];

export function getServiceAddonsFor(category: CategoryId): ServiceAddon[] {
  return serviceAddons.filter((addon) => addon.categories.includes(category));
}

export type InstalmentPlan = {
  months: number;
  /** Yearly interest in percent. */
  interest: number;
};

export const instalmentPlans: InstalmentPlan[] = [
  { months: 3, interest: 0 },
  { months: 6, interest: 0 },
  { months: 12, interest: 7.9 },
  { months: 24, interest: 9.9 },
];

/** Orders below this total (in cents) cannot be paid in instalments. */
export const instalmentsFrom = 10000;

export function monthlyRate(total: number, plan: InstalmentPlan): number {
  const interest = total * (plan.interest / 100) * (plan.months / 12);
  return Math.ceil((total + interest) / plan.months);
}

const accessories: Partial<Record<CategoryId, string>> = {
  tents: "ollvan-air-lite-pad",
  backpacks: "ollvan-trail-bottle-750",
  clothing: "hollin-merino-150-tee",
  footwear: "hollin-merino-150-tee",
  cooking: "brackfell-titan-pot-900",
  sleeping: "ollvan-air-lite-pad",
  climbing: "sorrel-peak-dynamic-rope-60",
  water: "hollin-squeeze-filter",
};

/** One product that customers often buy together with `product`. */
export function getAccessoryFor(product: Product): Product | undefined {
  const slug = accessories[product.category];
  return slug && slug !== product.slug ? getProduct(slug) : undefined;
}
