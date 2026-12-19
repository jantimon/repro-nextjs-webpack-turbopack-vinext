import type { CareSymbol } from "./productDetails";

export type VideoChapter = { start: number; title: string; summary: string };

export type WarrantyTerm = { label: string; value: string };

export type RepairOption = {
  id: string;
  title: string;
  description: string;
  /** Price in cents; 0 when covered by the warranty. */
  price: number;
  days: number;
};

export type RepairStore = {
  id: string;
  name: string;
  street: string;
  hours: { label: string; days: number[]; opens: string; closes: string }[];
};

export type CareSymbolInfo = { symbol: CareSymbol; title: string; text: string };

export const videoChapters: VideoChapter[] = [
  { start: 0, title: "Unboxing", summary: "What comes in the box and how it is packed." },
  {
    start: 42,
    title: "Features in detail",
    summary: "Zips, pockets, vents and adjusters up close.",
  },
  {
    start: 135,
    title: "In use on the trail",
    summary: "Two days in the hills in changing weather.",
  },
  {
    start: 210,
    title: "Packing it away",
    summary: "How it folds down and where it fits in a pack.",
  },
];

export const videoTranscript = [
  "Hi, I'm Ruairi from the Brindlewick store. Today we take this one out for a weekend in the hills.",
  "Out of the box you get the product, a stuff sack and a short repair kit. Everything has a place.",
  "The first night brought rain and wind from the west. Nothing came through and nothing flapped.",
  "On the way home it packs down to about the size of a water bottle, so it fits in the lid pocket.",
];

export function formatVideoTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

export const warrantyTerms: WarrantyTerm[] = [
  { label: "Starts", value: "On the day of delivery or collection" },
  { label: "Covers", value: "Defects in material and workmanship" },
  { label: "Excludes", value: "Normal wear, accidents and changes you made yourself" },
  { label: "Proof", value: "Your order in your account, or the till receipt" },
];

export const warrantyClaimSteps = [
  {
    id: "report",
    title: "Report the fault",
    text: "Open the order in your account and choose 'Report a problem'. Add a photo of the fault.",
  },
  {
    id: "send",
    title: "Send it in or bring it by",
    text: "Print the free label, or hand the item in at any store. Clean it first, please.",
  },
  {
    id: "decision",
    title: "Repair, replace or refund",
    text: "Our workshop checks the item within five working days and repairs it where it can.",
  },
];

export const repairOptions: RepairOption[] = [
  {
    id: "zip",
    title: "Replace a zip slider",
    description: "New slider on the existing tape, same colour where we have it.",
    price: 1900,
    days: 5,
  },
  {
    id: "seam",
    title: "Reseal or restitch a seam",
    description: "Up to 30 cm of seam, taped again on waterproof fabrics.",
    price: 2900,
    days: 7,
  },
  {
    id: "patch",
    title: "Patch a tear",
    description: "Matching fabric patch on tears up to 5 cm, inside and out.",
    price: 2400,
    days: 7,
  },
  {
    id: "check",
    title: "Warranty check",
    description: "We look at the fault and tell you whether the warranty covers it.",
    price: 0,
    days: 10,
  },
];

export const repairStores: RepairStore[] = [
  {
    id: "brindlewick",
    name: "Cairnline Brindlewick",
    street: "14 Mill Lane, Brindlewick",
    hours: [
      { label: "Mon–Fri", days: [1, 2, 3, 4, 5], opens: "09:30", closes: "19:00" },
      { label: "Sat", days: [6], opens: "09:00", closes: "18:00" },
    ],
  },
  {
    id: "harbour",
    name: "Cairnline Harbour Street",
    street: "3 Harbour Street, Eastmere",
    hours: [
      { label: "Mon–Sat", days: [1, 2, 3, 4, 5, 6], opens: "10:00", closes: "19:00" },
      { label: "Sun", days: [0], opens: "11:00", closes: "16:00" },
    ],
  },
];

export const repairDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const careSymbols: CareSymbolInfo[] = [
  {
    symbol: "wash30",
    title: "Machine wash at 30 °C",
    text: "Gentle cycle, closed zips and hook-and-loop tabs. Use a technical wash, no softener.",
  },
  {
    symbol: "handWash",
    title: "Hand wash only",
    text: "Lukewarm water and a mild wash. Press the water out, do not wring.",
  },
  {
    symbol: "noBleach",
    title: "Do not bleach",
    text: "Bleach attacks coatings and membranes. Treat stains with soap and a soft brush.",
  },
  {
    symbol: "noTumbleDry",
    title: "Do not tumble dry",
    text: "Heat can melt laminated seams. Hang it up somewhere airy.",
  },
  {
    symbol: "noIron",
    title: "Do not iron",
    text: "The fabric or print does not take an iron. Hang it up to let creases drop out.",
  },
  {
    symbol: "airDry",
    title: "Dry flat in the shade",
    text: "Lay it flat out of direct sun, so the fabric keeps its shape and colour.",
  },
];
