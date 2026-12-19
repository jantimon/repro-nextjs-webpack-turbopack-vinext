import type { CategoryId } from "@example/data";

export type OrderStatus = "processing" | "shipped" | "delivered" | "returned";

export type Address = {
  id: string;
  name: string;
  street: string;
  postcode: string;
  town: string;
  country: string;
};

export type OrderItem = {
  productSlug: string;
  name: string;
  brand: string;
  category: CategoryId;
  code: string;
  color: string;
  size?: string;
  quantity: number;
  /** Unit price in cents. */
  price: number;
  reviewed: boolean;
};

export type TrackingUpdate = {
  id: string;
  time: string;
  place: string;
  description: string;
  kind: "info" | "transit" | "delivered" | "problem";
};

export type Shipment = {
  carrier: string;
  trackingNumber: string;
  events: TrackingUpdate[];
};

export type PaymentMethod = "card" | "wallet" | "invoice" | "giftCard";

export type Order = {
  id: string;
  number: string;
  placedAt: string;
  packedAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  status: OrderStatus;
  lines: OrderItem[];
  /** Delivery fee in cents. */
  deliveryFee: number;
  /** Voucher discount in cents. */
  voucher: number;
  payment: { method: PaymentMethod; detail: string; paidAt: string };
  deliveryAddressId: string;
  billingAddressId: string;
  shipment?: Shipment;
  returnDaysLeft?: number;
};

export const customer = {
  firstName: "Mira",
  lastName: "Holm",
  email: "mira.holm@example.com",
  phone: "0555 501 842",
  memberSince: 2019,
  clubLevel: "Ridge",
  clubPoints: 1840,
  nextClubLevel: { name: "Summit", points: 2500 },
  passwordChangedAt: "2026-03-02T09:12:00Z",
  newsletterTopics: ["arrivals", "guides"],
};

export const addresses: Address[] = [
  {
    id: "home",
    name: "Mira Holm",
    street: "14 Linden Row",
    postcode: "4022",
    town: "Brindlewick",
    country: "Velmora",
  },
  {
    id: "studio",
    name: "Mira Holm, Studio Ferne",
    street: "185 Orchard Street",
    postcode: "4024",
    town: "Brindlewick",
    country: "Velmora",
  },
  {
    id: "parents",
    name: "Anke Holm",
    street: "3 Dyke Lane",
    postcode: "4890",
    town: "Saltmarsh",
    country: "Velmora",
  },
];

export const defaultAddressIds = { delivery: "home", billing: "studio" };

export const returnReasons = [
  { value: "size", title: "Wrong size", description: "Too small or too large" },
  { value: "fit", title: "Doesn't fit well", description: "The cut or shape is not right for me" },
  {
    value: "different",
    title: "Not as described",
    description: "Colour, material or features differ",
  },
  { value: "damaged", title: "Arrived damaged", description: "Faulty or broken on arrival" },
  { value: "changed-mind", title: "Changed my mind", description: "No longer needed" },
];

export const orders: Order[] = [
  {
    id: "248113",
    number: "CO-248113",
    placedAt: "2026-12-14T18:40:00Z",
    status: "processing",
    lines: [
      {
        productSlug: "tarnwick-alpine-minus-10-bag",
        name: "Alpine −10 Down Sleeping Bag",
        brand: "Tarnwick",
        category: "sleeping",
        code: "TW-AL10-EMB-R",
        color: "Ember",
        size: "Regular",
        quantity: 1,
        price: 44900,
        reviewed: false,
      },
      {
        productSlug: "ollvan-air-lite-pad",
        name: "Air Lite Sleeping Pad",
        brand: "Ollvan",
        category: "sleeping",
        code: "OV-ALP-SUN",
        color: "Sun",
        quantity: 1,
        price: 13900,
        reviewed: false,
      },
    ],
    deliveryFee: 0,
    voucher: 2000,
    payment: { method: "card", detail: "Card ending 4417", paidAt: "2026-12-14T18:41:00Z" },
    deliveryAddressId: "home",
    billingAddressId: "studio",
  },
  {
    id: "247902",
    number: "CO-247902",
    placedAt: "2026-12-08T07:55:00Z",
    packedAt: "2026-12-08T14:20:00Z",
    shippedAt: "2026-12-09T06:05:00Z",
    status: "shipped",
    lines: [
      {
        productSlug: "brackfell-loft-down-jacket",
        name: "Loft Down Jacket",
        brand: "Brackfell",
        category: "clothing",
        code: "BF-LDJ-NAV-M",
        color: "Navy",
        size: "M",
        quantity: 1,
        price: 27900,
        reviewed: false,
      },
      {
        productSlug: "hollin-merino-150-tee",
        name: "Merino 150 Base Layer Tee",
        brand: "Hollin",
        category: "clothing",
        code: "HL-M150-SAG-M",
        color: "Sage",
        size: "M",
        quantity: 2,
        price: 6900,
        reviewed: false,
      },
      {
        productSlug: "hollin-camp-mug",
        name: "Insulated Camp Mug",
        brand: "Hollin",
        category: "cooking",
        code: "HL-MUG-STN",
        color: "Stone",
        quantity: 1,
        price: 2400,
        reviewed: false,
      },
    ],
    deliveryFee: 0,
    voucher: 0,
    payment: { method: "wallet", detail: "mira.holm@example.com", paidAt: "2026-12-08T07:56:00Z" },
    deliveryAddressId: "parents",
    billingAddressId: "studio",
    shipment: {
      carrier: "Parcelway",
      trackingNumber: "PW 3318 7720 4415",
      events: [
        {
          id: "e1",
          time: "2026-12-09T06:05:00Z",
          place: "Cairnline warehouse, Elderbank",
          description: "Handed over to Parcelway",
          kind: "info",
        },
        {
          id: "e2",
          time: "2026-12-09T21:40:00Z",
          place: "Parcel centre Kestrel Quay",
          description: "Sorted for delivery region",
          kind: "transit",
        },
        {
          id: "e3",
          time: "2026-12-10T11:15:00Z",
          place: "Saltmarsh depot",
          description: "Delivery delayed by weather, new attempt tomorrow",
          kind: "problem",
        },
        {
          id: "e4",
          time: "2026-12-11T07:30:00Z",
          place: "Saltmarsh depot",
          description: "Out for delivery",
          kind: "transit",
        },
      ],
    },
  },
  {
    id: "246587",
    number: "CO-246587",
    placedAt: "2026-10-21T16:12:00Z",
    packedAt: "2026-10-22T09:00:00Z",
    shippedAt: "2026-10-22T15:45:00Z",
    deliveredAt: "2026-10-24T10:20:00Z",
    status: "delivered",
    lines: [
      {
        productSlug: "tarnwick-summit-mid-boot",
        name: "Summit Mid Waterproof Boot",
        brand: "Tarnwick",
        category: "footwear",
        code: "TW-SMB-BRN-39",
        color: "Brown",
        size: "EU 39",
        quantity: 1,
        price: 21900,
        reviewed: false,
      },
      {
        productSlug: "brackfell-storm-shell-jacket",
        name: "Storm Shell Rain Jacket",
        brand: "Brackfell",
        category: "clothing",
        code: "BF-SSJ-EMB-S",
        color: "Ember",
        size: "S",
        quantity: 1,
        price: 24900,
        reviewed: true,
      },
    ],
    deliveryFee: 0,
    voucher: 0,
    payment: { method: "invoice", detail: "Invoice, 30 days", paidAt: "2026-11-03T08:00:00Z" },
    deliveryAddressId: "home",
    billingAddressId: "studio",
    returnDaysLeft: 4,
    shipment: {
      carrier: "Parcelway",
      trackingNumber: "PW 3301 5528 0912",
      events: [
        {
          id: "e1",
          time: "2026-10-22T15:45:00Z",
          place: "Cairnline warehouse, Elderbank",
          description: "Handed over to Parcelway",
          kind: "info",
        },
        {
          id: "e2",
          time: "2026-10-23T04:10:00Z",
          place: "Parcel centre Brindlewick South",
          description: "Sorted for delivery region",
          kind: "transit",
        },
        {
          id: "e3",
          time: "2026-10-24T10:20:00Z",
          place: "Brindlewick Old Town",
          description: "Delivered to the recipient",
          kind: "delivered",
        },
      ],
    },
  },
  {
    id: "245210",
    number: "CO-245210",
    placedAt: "2026-07-03T12:30:00Z",
    packedAt: "2026-07-03T17:10:00Z",
    shippedAt: "2026-07-04T08:00:00Z",
    deliveredAt: "2026-07-05T13:45:00Z",
    status: "returned",
    lines: [
      {
        productSlug: "ollvan-dash-trail-runner",
        name: "Dash Trail Runner",
        brand: "Ollvan",
        category: "footwear",
        code: "OV-DTR-LIM-40",
        color: "Lime",
        size: "EU 40",
        quantity: 1,
        price: 15900,
        reviewed: false,
      },
    ],
    deliveryFee: 495,
    voucher: 0,
    payment: { method: "card", detail: "Card ending 4417", paidAt: "2026-07-03T12:31:00Z" },
    deliveryAddressId: "home",
    billingAddressId: "home",
  },
  {
    id: "244078",
    number: "CO-244078",
    placedAt: "2026-04-18T09:05:00Z",
    packedAt: "2026-04-18T13:30:00Z",
    shippedAt: "2026-04-18T18:00:00Z",
    deliveredAt: "2026-04-20T11:05:00Z",
    status: "delivered",
    lines: [
      {
        productSlug: "tarnwick-ridge-2-tent",
        name: "Ridge 2 Backpacking Tent",
        brand: "Tarnwick",
        category: "tents",
        code: "TW-RD2-MOS",
        color: "Moss",
        quantity: 1,
        price: 34900,
        reviewed: true,
      },
      {
        productSlug: "brackfell-pocket-stove",
        name: "Pocket Gas Stove",
        brand: "Brackfell",
        category: "cooking",
        code: "BF-PGS-SLV",
        color: "Silver",
        quantity: 1,
        price: 4900,
        reviewed: false,
      },
      {
        productSlug: "brackfell-titan-pot-900",
        name: "Titan Pot 900 ml",
        brand: "Brackfell",
        category: "cooking",
        code: "BF-TP9-TI",
        color: "Titanium",
        quantity: 1,
        price: 4400,
        reviewed: false,
      },
      {
        productSlug: "hollin-squeeze-filter",
        name: "Squeeze Water Filter",
        brand: "Hollin",
        category: "water",
        code: "HL-SQF-BLU",
        color: "Blue",
        quantity: 1,
        price: 3900,
        reviewed: false,
      },
    ],
    deliveryFee: 0,
    voucher: 1500,
    payment: {
      method: "giftCard",
      detail: "Gift card ending 0291",
      paidAt: "2026-04-18T09:06:00Z",
    },
    deliveryAddressId: "home",
    billingAddressId: "studio",
  },
  {
    id: "241936",
    number: "CO-241936",
    placedAt: "2025-11-27T20:15:00Z",
    packedAt: "2025-11-28T10:40:00Z",
    shippedAt: "2025-11-28T16:20:00Z",
    deliveredAt: "2025-12-01T09:50:00Z",
    status: "delivered",
    lines: [
      {
        productSlug: "hollin-grid-fleece",
        name: "Grid Fleece Hoody",
        brand: "Hollin",
        category: "clothing",
        code: "HL-GFH-OAT-M",
        color: "Oat",
        size: "M",
        quantity: 1,
        price: 9900,
        reviewed: true,
      },
      {
        productSlug: "ollvan-scout-14-kids",
        name: "Scout 14 Kids' Pack",
        brand: "Ollvan",
        category: "backpacks",
        code: "OV-S14-CRL",
        color: "Coral",
        quantity: 1,
        price: 5900,
        reviewed: true,
      },
    ],
    deliveryFee: 0,
    voucher: 0,
    payment: { method: "wallet", detail: "mira.holm@example.com", paidAt: "2025-11-27T20:16:00Z" },
    deliveryAddressId: "parents",
    billingAddressId: "home",
  },
  {
    id: "240502",
    number: "CO-240502",
    placedAt: "2025-06-09T07:20:00Z",
    packedAt: "2025-06-09T11:00:00Z",
    shippedAt: "2025-06-09T17:30:00Z",
    deliveredAt: "2025-06-11T12:10:00Z",
    status: "delivered",
    lines: [
      {
        productSlug: "sorrel-peak-trek-55",
        name: "Trek 55+10 Backpack",
        brand: "Sorrel Peak",
        category: "backpacks",
        code: "SP-T55-RST",
        color: "Rust",
        quantity: 1,
        price: 23900,
        reviewed: true,
      },
      {
        productSlug: "ollvan-trail-bottle-750",
        name: "Trail Bottle 750 ml",
        brand: "Ollvan",
        category: "water",
        code: "OV-TB7-SMK",
        color: "Smoke",
        quantity: 2,
        price: 1900,
        reviewed: false,
      },
    ],
    deliveryFee: 0,
    voucher: 0,
    payment: { method: "card", detail: "Card ending 0836", paidAt: "2025-06-09T07:21:00Z" },
    deliveryAddressId: "home",
    billingAddressId: "home",
  },
  {
    id: "236871",
    number: "CO-236871",
    placedAt: "2024-09-14T10:45:00Z",
    packedAt: "2024-09-14T15:30:00Z",
    shippedAt: "2024-09-15T07:00:00Z",
    deliveredAt: "2024-09-17T14:25:00Z",
    status: "delivered",
    lines: [
      {
        productSlug: "sorrel-peak-vertex-harness",
        name: "Vertex Climbing Harness",
        brand: "Sorrel Peak",
        category: "climbing",
        code: "SP-VTX-TEA-S",
        color: "Teal",
        size: "S",
        quantity: 1,
        price: 7900,
        reviewed: true,
      },
    ],
    deliveryFee: 495,
    voucher: 0,
    payment: { method: "card", detail: "Card ending 0836", paidAt: "2024-09-14T10:46:00Z" },
    deliveryAddressId: "home",
    billingAddressId: "home",
  },
];

export function getOrder(id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}

export function getAddress(id: string): Address | undefined {
  return addresses.find((address) => address.id === id);
}

export function getOrderYear(order: Order): number {
  return Number(order.placedAt.slice(0, 4));
}

export function getOrderSubtotal(order: Order): number {
  return order.lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function getOrderTotal(order: Order): number {
  return getOrderSubtotal(order) + order.deliveryFee - order.voucher;
}

export function isOpenOrder(order: Order): boolean {
  return order.status === "processing" || order.status === "shipped";
}

export function filterOrders(
  list: Order[],
  filters: { query: string; year: string; status: OrderStatus | "all" },
): Order[] {
  const query = filters.query.trim().toLowerCase();
  return list.filter((order) => {
    if (filters.year !== "all" && String(getOrderYear(order)) !== filters.year) {
      return false;
    }
    if (filters.status !== "all" && order.status !== filters.status) {
      return false;
    }
    if (!query) {
      return true;
    }
    return (
      order.number.toLowerCase().includes(query) ||
      order.lines.some((line) => line.name.toLowerCase().includes(query))
    );
  });
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

/** "14 Dec 2026"; fixed to UTC so server and client render the same text. */
export function formatDate(iso: string): string {
  return dateFormat.format(new Date(iso));
}

export function formatTime(iso: string): string {
  return timeFormat.format(new Date(iso));
}
