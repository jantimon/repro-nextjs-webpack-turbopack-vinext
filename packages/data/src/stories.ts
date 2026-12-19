export type Story = {
  id: string;
  title: string;
  tag: "Trip report" | "How-to" | "Interview" | "Gear test";
  author: string;
  dateLabel: string;
  /** Product slugs that appear in the story. */
  productSlugs: string[];
};

export const stories: Story[] = [
  {
    id: "s1",
    title: "Five days on the high ridge route",
    tag: "Trip report",
    author: "Mara Lind",
    dateLabel: "12 Nov",
    productSlugs: ["tarnwick-ridge-2-tent", "sorrel-peak-trek-55"],
  },
  {
    id: "s2",
    title: "Packing light for a winter overnight",
    tag: "How-to",
    author: "Jonas Weber",
    dateLabel: "3 Nov",
    productSlugs: ["tarnwick-alpine-minus-10-bag", "ollvan-air-lite-pad"],
  },
  {
    id: "s3",
    title: "We tested six rain shells in a wet week",
    tag: "Gear test",
    author: "Priya Nair",
    dateLabel: "28 Oct",
    productSlugs: ["brackfell-storm-shell-jacket"],
  },
  {
    id: "s4",
    title: "Meet the team that repairs your tent",
    tag: "Interview",
    author: "Lea Brunner",
    dateLabel: "15 Oct",
    productSlugs: ["tarnwick-ridge-1-tent", "brackfell-flat-tarp"],
  },
  {
    id: "s5",
    title: "One stove, three meals, no washing up",
    tag: "How-to",
    author: "Tom Okafor",
    dateLabel: "2 Oct",
    productSlugs: ["brackfell-pocket-stove", "brackfell-titan-pot-900"],
  },
];

export function getStoriesForProduct(slug: string): Story[] {
  return stories.filter((story) => story.productSlugs.includes(slug));
}
