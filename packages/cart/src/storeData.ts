export type Store = {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  hours: string;
  /** Orders placed before noon can be collected from this time. */
  pickupFrom: string;
};

export type StockLevel = "high" | "low" | "none";

export const stores: Store[] = [
  {
    id: "brindlewick",
    name: "Brindlewick",
    address: "14 Mill Lane",
    distanceKm: 2.4,
    hours: "Mon–Sat 09:00–19:00",
    pickupFrom: "14:00",
  },
  {
    id: "kestrel-quay",
    name: "Kestrel Quay",
    address: "3 Harbour Walk",
    distanceKm: 6.1,
    hours: "Mon–Sat 10:00–18:30",
    pickupFrom: "15:00",
  },
  {
    id: "elderbank",
    name: "Elderbank",
    address: "Unit 7, Elderbank Retail Park",
    distanceKm: 11.8,
    hours: "Mon–Sun 09:30–20:00",
    pickupFrom: "14:00",
  },
  {
    id: "fellside",
    name: "Fellside",
    address: "41 Market Street",
    distanceKm: 24.5,
    hours: "Tue–Sat 09:00–17:30",
    pickupFrom: "13:00",
  },
  {
    id: "brookmoor",
    name: "Brookmoor",
    address: "2 Station Road",
    distanceKm: 38.2,
    hours: "Mon–Sat 09:00–18:00",
    pickupFrom: "15:00",
  },
  {
    id: "fennmoor",
    name: "Fennmoor Outlet",
    address: "Fennmoor Arcade, Level 1",
    distanceKm: 52.0,
    hours: "Mon–Sun 10:00–20:00",
    pickupFrom: "16:00",
  },
];

export type StoreStock = { store: Store; count: number; level: StockLevel };

export function stockLevel(count: number): StockLevel {
  if (count === 0) {
    return "none";
  }
  return count < 3 ? "low" : "high";
}

// Store stock is not part of the product data; derive a stable count per product and store.
export function getStoreStock(productSlug: string): StoreStock[] {
  const seed = [...productSlug].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return stores.map((store, index) => {
    const count = (seed * (index + 3)) % 7;
    return { store, count, level: stockLevel(count) };
  });
}
