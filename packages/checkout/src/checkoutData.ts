import {
  expressDeliveryFee,
  freeDeliveryFrom,
  standardDeliveryFee,
  stockLevel,
  stores,
  type StoreStock,
} from "@example/cart";

export type CheckoutStepId = "address" | "delivery" | "payment" | "review";

export const checkoutSteps: { id: CheckoutStepId; label: string; title: string; href: string }[] = [
  { id: "address", label: "Address", title: "Delivery address", href: "/checkout" },
  { id: "delivery", label: "Delivery", title: "Delivery", href: "/checkout/delivery" },
  { id: "payment", label: "Payment", title: "Payment", href: "/checkout/payment" },
  { id: "review", label: "Review", title: "Check your order", href: "/checkout/review" },
];

export type Address = {
  name: string;
  street: string;
  postcode: string;
  town: string;
  country: string;
};

export const savedAddresses: (Address & { id: string; label: string })[] = [
  {
    id: "home",
    label: "Home",
    name: "Maren Holt",
    street: "27 Alder Row",
    postcode: "4021",
    town: "Brindlewick",
    country: "Velmora",
  },
  {
    id: "work",
    label: "Work",
    name: "Maren Holt, Fernlea Studio",
    street: "9 Quarry Yard",
    postcode: "4108",
    town: "Kestrel Quay",
    country: "Velmora",
  },
];

export function formatAddress(address: Address): string {
  return `${address.street}, ${address.postcode} ${address.town}`;
}

export type DeliveryMethodId = "standard" | "express" | "evening" | "pickup";

export type DeliveryMethod = {
  id: DeliveryMethodId;
  name: string;
  description: string;
  /** Price in cents; standard delivery is free from `freeDeliveryFrom`. */
  price: number;
  deliveryDays: number;
  mark: string;
};

export const deliveryMethods: DeliveryMethod[] = [
  {
    id: "standard",
    name: "Standard delivery",
    description: "Tracked parcel, delivered to your door or a safe place.",
    price: standardDeliveryFee,
    deliveryDays: 2,
    mark: "2d",
  },
  {
    id: "express",
    name: "Express",
    description: "Order by 14:00 for delivery the next working day.",
    price: expressDeliveryFee,
    deliveryDays: 1,
    mark: "1d",
  },
  {
    id: "evening",
    name: "Evening delivery",
    description: "Pick a two-hour slot between 18:00 and 22:00.",
    price: 890,
    deliveryDays: 1,
    mark: "pm",
  },
  {
    id: "pickup",
    name: "Pick up in store",
    description: "Free. We text you when your order is ready.",
    price: 0,
    deliveryDays: 1,
    mark: "shop",
  },
];

export function deliveryPrice(method: DeliveryMethod, subtotal: number): number {
  return method.id === "standard" && subtotal >= freeDeliveryFrom ? 0 : method.price;
}

export type EveningDay = { id: string; label: string; slots: { time: string; full: boolean }[] };

export const eveningDays: EveningDay[] = [
  {
    id: "tue",
    label: "Tue",
    slots: [
      { time: "18:00–20:00", full: true },
      { time: "20:00–22:00", full: false },
    ],
  },
  {
    id: "wed",
    label: "Wed",
    slots: [
      { time: "18:00–20:00", full: false },
      { time: "20:00–22:00", full: false },
    ],
  },
  {
    id: "thu",
    label: "Thu",
    slots: [
      { time: "18:00–20:00", full: false },
      { time: "20:00–22:00", full: true },
    ],
  },
  {
    id: "fri",
    label: "Fri",
    slots: [
      { time: "18:00–20:00", full: false },
      { time: "20:00–22:00", full: false },
    ],
  },
  { id: "sat", label: "Sat", slots: [{ time: "18:00–20:00", full: false }] },
];

const pickupCounts: Record<string, number> = {
  brindlewick: 6,
  "kestrel-quay": 2,
  elderbank: 9,
  fellside: 0,
};

export const pickupStores: StoreStock[] = stores
  .filter((store) => store.id in pickupCounts)
  .map((store) => {
    const count = pickupCounts[store.id] ?? 0;
    return { store, count, level: stockLevel(count) };
  });

export type PaymentMethodId = "card" | "wallet" | "invoice" | "instalments" | "transfer";

export const paymentMethods: { id: PaymentMethodId; name: string; description: string }[] = [
  { id: "card", name: "Credit or debit card", description: "Debit, credit and charge cards" },
  { id: "wallet", name: "Wallet", description: "You confirm the payment in your wallet app." },
  { id: "invoice", name: "Invoice", description: "Pay within 30 days of delivery." },
  { id: "instalments", name: "Instalments", description: "Spread the cost over 3 to 24 months." },
  { id: "transfer", name: "Bank transfer", description: "We ship once your payment arrives." },
];

export const termsSections: { id: string; title: string; text: string }[] = [
  {
    id: "contract",
    title: "Your contract with us",
    text: "The contract is made when we confirm your order by email. Until then we may decline an order, for example when an item sold out while you were checking out.",
  },
  {
    id: "prices",
    title: "Prices and payment",
    text: "All prices include VAT. Delivery costs are shown before you place the order. Invoices are due 30 days after delivery.",
  },
  {
    id: "delivery",
    title: "Delivery",
    text: "Delivery dates are estimates. If an item is delayed by more than 14 days, you may cancel it at no cost.",
  },
  {
    id: "returns",
    title: "Returns",
    text: "You can return unused items within 30 days, Club members within 100 days. Returns by post and in store are free.",
  },
  {
    id: "warranty",
    title: "Warranty",
    text: "The legal warranty is two years. Tents, packs and boots from our own workshop brands are covered for five.",
  },
];

export const checkoutHotline = { display: "0555 214 330", href: "tel:0555214330" };

export const checkoutHours: { label: string; days: number[]; opens: string; closes: string }[] = [
  { label: "Mon–Fri", days: [1, 2, 3, 4, 5], opens: "08:00", closes: "20:00" },
  { label: "Sat", days: [6], opens: "09:00", closes: "17:00" },
];

export const confirmedOrder = {
  number: "CL-2048-1173",
  email: "maren.holt@fernlea.example",
};
