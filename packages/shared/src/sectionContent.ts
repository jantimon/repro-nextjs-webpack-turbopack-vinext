import type { IconName } from "@example/ui";

export type ImpactFigure = {
  value: string;
  label: string;
  text: string;
  tone: "primary" | "success" | "accent";
};

export const impactFigures: ImpactFigure[] = [
  {
    value: "4,180",
    label: "items repaired last year",
    text: "Our workshops fix zips, seams, poles and soles, most of them within a week.",
    tone: "primary",
  },
  {
    value: "12 t",
    label: "of gear recycled",
    text: "Bring worn-out clothing and boots to any store. We sort it for reuse or recycling.",
    tone: "success",
  },
  {
    value: "2,600",
    label: "rentals this season",
    text: "Tents, packs and skis to try on a real trip before you buy your own.",
    tone: "accent",
  },
];

export type Advisor = {
  name: string;
  specialty: string;
  topics: string[];
  languages: string[];
  store: string;
};

export const advisors: Advisor[] = [
  {
    name: "Maren Holt",
    specialty: "Tents and shelters",
    topics: ["tents", "sleeping"],
    languages: ["English", "German"],
    store: "Brindlewick",
  },
  {
    name: "Tobias Reil",
    specialty: "Boots and fitting",
    topics: ["footwear", "clothing"],
    languages: ["English", "French"],
    store: "Harbour Street",
  },
  {
    name: "Ines Calder",
    specialty: "Packs and long trails",
    topics: ["backpacks", "water"],
    languages: ["English", "Spanish"],
    store: "Brindlewick",
  },
  {
    name: "Jonas Pike",
    specialty: "Climbing and ropes",
    topics: ["climbing"],
    languages: ["English", "German", "Italian"],
    store: "Quillmoor",
  },
];

export type RentalItem = {
  name: string;
  /** Price per weekend, in cents. */
  pricePerWeekend: number;
  note: string;
};

export const rentalItems: RentalItem[] = [
  {
    name: "Backpacking tents",
    pricePerWeekend: 3500,
    note: "1 to 3 people, poles and pegs included",
  },
  { name: "Trekking packs", pricePerWeekend: 1900, note: "45 to 70 litres, fitted in store" },
  { name: "Touring skis", pricePerWeekend: 4900, note: "Skins and bindings set to your boots" },
];

export type RepairStepContent = { icon: IconName; title: string; text: string };

export const repairSteps: RepairStepContent[] = [
  {
    icon: "store",
    title: "Bring it in",
    text: "Drop your gear at any store or send it with a free label.",
  },
  {
    icon: "info",
    title: "Get a quote",
    text: "We check the damage and send you a fixed price within three days.",
  },
  {
    icon: "check",
    title: "Back on the trail",
    text: "Most repairs are done in a week. Collect in store or have it delivered.",
  },
];

export const repairPricesFrom = [
  { item: "Zip replacement", price: 2400 },
  { item: "Tent pole section", price: 1500 },
  { item: "Boot resole", price: 6900 },
];

export type CustomerQuoteContent = {
  name: string;
  place: string;
  rating: number;
  text: string;
};

export const customerQuotes: CustomerQuoteContent[] = [
  {
    name: "Lena K.",
    place: "Brindlewick",
    rating: 5,
    text: "The advisor fitted my pack in ten minutes and it sat right for the whole week on the coast path.",
  },
  {
    name: "Arjun P.",
    place: "Quillmoor",
    rating: 4.5,
    text: "Ordered on Monday evening, tent was at my door on Tuesday. Pitched it in the garden the same night.",
  },
  {
    name: "Sofie M.",
    place: "Harbour Street",
    rating: 5,
    text: "My boots were resoled for a fraction of a new pair. They feel exactly as before.",
  },
  {
    name: "Daniel R.",
    place: "Brindlewick",
    rating: 4,
    text: "Swapped my jacket for a bigger size in store without any fuss. Kept my receipt on the phone.",
  },
  {
    name: "Hanna B.",
    place: "Quillmoor",
    rating: 5,
    text: "Rented a tent first, loved it, and the rental fee came off the price when I bought it.",
  },
];

export type LocalEvent = {
  id: string;
  title: string;
  store: string;
  date: string;
  time: string;
  kind: "Workshop" | "Talk" | "Group hike";
  free: boolean;
};

export const localEvents: LocalEvent[] = [
  {
    id: "stove-basics",
    title: "Stove basics: cooking on a single burner",
    store: "Brindlewick",
    date: "2027-01-14",
    time: "18:30",
    kind: "Workshop",
    free: true,
  },
  {
    id: "winter-layers",
    title: "Layering for winter walks",
    store: "Harbour Street",
    date: "2027-01-21",
    time: "19:00",
    kind: "Talk",
    free: true,
  },
  {
    id: "ridge-hike",
    title: "Sunrise walk on the north ridge",
    store: "Quillmoor",
    date: "2027-01-25",
    time: "07:00",
    kind: "Group hike",
    free: false,
  },
];

export type HelpfulLink = { label: string; href: string };

export const helpfulLinks: HelpfulLink[] = [
  { label: "Delivery times and costs", href: "/help/delivery" },
  { label: "Returns and refunds", href: "/help/returns" },
  { label: "Find your size", href: "/guides" },
  { label: "Warranty and repairs", href: "/help/repairs" },
];
