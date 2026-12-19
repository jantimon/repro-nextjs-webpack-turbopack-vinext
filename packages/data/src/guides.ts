import type { CategoryId } from "./types";

export type Guide = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: CategoryId;
  readingMinutes: number;
};

export const guides: Guide[] = [
  {
    id: "g1",
    slug: "choosing-a-backpacking-tent",
    title: "Choosing a backpacking tent",
    summary: "Weight, floor space and how many doors you really need.",
    category: "tents",
    readingMinutes: 8,
  },
  {
    id: "g2",
    slug: "fitting-a-trekking-pack",
    title: "How to fit a trekking pack",
    summary: "Back length, hip belt and load lifters in five steps.",
    category: "backpacks",
    readingMinutes: 6,
  },
  {
    id: "g3",
    slug: "layering-for-cold-hikes",
    title: "Layering for cold hikes",
    summary: "Base, mid and shell: what to wear and when to take it off.",
    category: "clothing",
    readingMinutes: 7,
  },
  {
    id: "g4",
    slug: "breaking-in-hiking-boots",
    title: "Breaking in hiking boots",
    summary: "Avoid blisters on the first long day out.",
    category: "footwear",
    readingMinutes: 4,
  },
  {
    id: "g5",
    slug: "sleeping-bag-temperature-ratings",
    title: "Sleeping bag temperature ratings explained",
    summary: "Comfort, limit and extreme, and which one to trust.",
    category: "sleeping",
    readingMinutes: 5,
  },
  {
    id: "g6",
    slug: "cooking-on-a-gas-canister-stove",
    title: "Cooking on a canister stove",
    summary: "Fuel use, wind shelter and cold-weather tricks.",
    category: "cooking",
    readingMinutes: 5,
  },
  {
    id: "g7",
    slug: "first-climbing-harness",
    title: "Your first climbing harness",
    summary: "Gym, crag or mountain: what changes in the fit.",
    category: "climbing",
    readingMinutes: 6,
  },
  {
    id: "g8",
    slug: "treating-water-on-the-trail",
    title: "Treating water on the trail",
    summary: "Filters, tablets and boiling compared.",
    category: "water",
    readingMinutes: 5,
  },
];

export function searchGuides(query: string): Guide[] {
  const text = query.toLowerCase();
  return guides.filter((guide) => `${guide.title} ${guide.summary}`.toLowerCase().includes(text));
}
