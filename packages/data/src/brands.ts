export type Brand = {
  name: string;
  slug: string;
  founded: number;
  tagline: string;
};

export const brands: Brand[] = [
  {
    name: "Tarnwick",
    slug: "tarnwick",
    founded: 1987,
    tagline: "Shelters and sleep systems from the northern lakes.",
  },
  {
    name: "Sorrel Peak",
    slug: "sorrel-peak",
    founded: 2004,
    tagline: "Packs and climbing gear, tested on the home crag.",
  },
  {
    name: "Brackfell",
    slug: "brackfell",
    founded: 1999,
    tagline: "Shells, stoves and tarps for wet weather.",
  },
  { name: "Hollin", slug: "hollin", founded: 2011, tagline: "Natural fibres and family camping." },
  { name: "Ollvan", slug: "ollvan", founded: 2016, tagline: "Light gear for fast days." },
];
