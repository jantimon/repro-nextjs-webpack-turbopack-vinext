export type Region = "north" | "south" | "east" | "west";

export type StoreService = "rental" | "repair" | "boot-fitting";

export type TravelMode = "car" | "train" | "bike";

export type OpeningSlot = {
  label: string;
  /** Days of the week, 0 = Sunday. */
  days: number[];
  opens: string;
  closes: string;
};

export type StoreEvent = {
  id: string;
  title: string;
  kind: "workshop" | "talk" | "meetup";
  date: string;
  description: string;
  spotsLeft: number;
  priceCents: number;
};

export type StaffMember = { name: string; role: string; specialties: string[] };

export type StoreDetails = {
  id: string;
  name: string;
  region: Region;
  street: string;
  postcode: string;
  town: string;
  phone: string;
  distanceKm: number;
  label?: "Flagship" | "Outlet";
  /** Position on the overview map, in percent of its width and height. */
  map: { x: number; y: number };
  hours: OpeningSlot[];
  holidayNotes: string[];
  services: StoreService[];
  events: StoreEvent[];
  team: StaffMember[];
  popularSlugs: string[];
  transit: string[];
  parking: string;
  directions: Record<TravelMode, { duration: string; steps: string[] }>;
};

export const regions: { value: Region; label: string }[] = [
  { value: "north", label: "North" },
  { value: "south", label: "South" },
  { value: "east", label: "East" },
  { value: "west", label: "West" },
];

export const serviceInfo: Record<
  StoreService,
  { label: string; description: string; duration: string; price: string }
> = {
  rental: {
    label: "Gear rental",
    description: "Tents, stoves, sleeping bags and packs for a weekend or a month.",
    duration: "15 min handover",
    price: "From €12 a day",
  },
  repair: {
    label: "Repair workshop",
    description: "Zips, seams, tent poles and boot resoling. Quote within a week.",
    duration: "20 min drop-off",
    price: "Free quote",
  },
  "boot-fitting": {
    label: "Boot fitting",
    description: "Foot scan, sizing and a walk on our test ramp with a trained fitter.",
    duration: "45 min",
    price: "Free",
  },
};

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const stores: StoreDetails[] = [
  {
    id: "brindlewick",
    name: "Brindlewick",
    region: "north",
    street: "14 Mill Lane",
    postcode: "4021",
    town: "Brindlewick",
    phone: "0555 550 214",
    distanceKm: 2.4,
    label: "Flagship",
    map: { x: 42, y: 22 },
    hours: [{ label: "Mon–Sat", days: [1, 2, 3, 4, 5, 6], opens: "09:00", closes: "19:00" }],
    holidayNotes: ["24 December: open until 14:00", "25 and 26 December: closed"],
    services: ["rental", "repair", "boot-fitting"],
    events: [
      {
        id: "winter-camping",
        title: "Winter camping basics",
        kind: "workshop",
        date: "Thu 15 January, 19:00",
        description: "Pitching in snow, staying dry and choosing a sleep system for frosty nights.",
        spotsLeft: 6,
        priceCents: 0,
      },
      {
        id: "stove-maintenance",
        title: "Look after your stove",
        kind: "workshop",
        date: "Sat 24 January, 10:30",
        description: "Clean jets, replace seals and test for leaks. Bring your own stove.",
        spotsLeft: 0,
        priceCents: 1500,
      },
      {
        id: "fennick-ridge",
        title: "430 km on the Fennick Ridge Trail",
        kind: "talk",
        date: "Wed 4 February, 19:30",
        description: "Our colleague Maddie on kit, resupply and three weeks of weather.",
        spotsLeft: 32,
        priceCents: 0,
      },
    ],
    team: [
      { name: "Maddie Fairburn", role: "Store manager", specialties: ["Long-distance hiking"] },
      { name: "Tomas Reyes", role: "Boot fitter", specialties: ["Wide feet", "Insoles"] },
      { name: "Priya Nandakumar", role: "Workshop", specialties: ["Tent repair", "Zips"] },
      { name: "Owen Hartley", role: "Advisor", specialties: ["Climbing", "Ropes"] },
    ],
    popularSlugs: [
      "tarnwick-ridge-2-tent",
      "sorrel-peak-trek-55",
      "tarnwick-summit-mid-boot",
      "brackfell-pocket-stove",
      "ollvan-air-lite-pad",
      "brackfell-storm-shell-jacket",
    ],
    transit: [
      "Brindlewick station, 6 minutes on foot",
      "Bus 21 and 36 to Mill Lane, stop outside the store",
    ],
    parking: "40 free spaces behind the store for 2 hours. Two EV chargers.",
    directions: {
      car: {
        duration: "Signposted from the R61",
        steps: [
          "Leave the R61 at the Mill Lane junction",
          "Turn left after the bridge",
          "Car park entrance is on Tanner Street",
        ],
      },
      train: {
        duration: "6 min walk",
        steps: [
          "Leave the station by the north exit",
          "Follow Station Parade to the clock tower",
          "Mill Lane is the second street on the right",
        ],
      },
      bike: {
        duration: "Covered racks at the entrance",
        steps: [
          "Take the riverside path to the old mill",
          "Cross at the footbridge",
          "Racks are left of the main door",
        ],
      },
    },
  },
  {
    id: "kestrel-quay",
    name: "Kestrel Quay",
    region: "east",
    street: "3 Harbour Walk",
    postcode: "4108",
    town: "Kestrel Quay",
    phone: "0555 300 813",
    distanceKm: 6.1,
    map: { x: 78, y: 38 },
    hours: [{ label: "Mon–Sat", days: [1, 2, 3, 4, 5, 6], opens: "10:00", closes: "18:30" }],
    holidayNotes: ["25 and 26 December: closed"],
    services: ["rental", "repair"],
    events: [
      {
        id: "sea-kayak-kit",
        title: "Packing for a sea-kayak trip",
        kind: "talk",
        date: "Fri 23 January, 18:30",
        description: "Dry bags, water filters and camp kitchens that fit through a hatch.",
        spotsLeft: 14,
        priceCents: 0,
      },
    ],
    team: [
      { name: "Hannah Okafor", role: "Store manager", specialties: ["Paddling", "Water"] },
      { name: "Luke Pemberton", role: "Workshop", specialties: ["Boot resoling"] },
    ],
    popularSlugs: [
      "ollvan-trail-bottle-750",
      "hollin-squeeze-filter",
      "hollin-merino-150-tee",
      "brackfell-titan-pot-900",
    ],
    transit: ["Ferry terminal, 3 minutes on foot", "Bus 5 to Harbour Walk"],
    parking: "Pay-and-display on the quay. Customers get the first hour refunded at the till.",
    directions: {
      car: {
        duration: "Quay car park",
        steps: ["Follow signs for the ferry terminal", "Park in the quay car park, level 2"],
      },
      train: {
        duration: "12 min walk",
        steps: [
          "Leave Kestrel Quay station towards the harbour",
          "Walk along the waterfront to the lifeboat station",
        ],
      },
      bike: {
        duration: "Racks on the quay",
        steps: ["Follow the coastal cycle route 1", "Racks are opposite the store"],
      },
    },
  },
  {
    id: "elderbank",
    name: "Elderbank",
    region: "south",
    street: "Unit 7, Elderbank Retail Park",
    postcode: "4310",
    town: "Elderbank",
    phone: "0555 778 400",
    distanceKm: 11.8,
    map: { x: 46, y: 76 },
    hours: [{ label: "Mon–Sun", days: [0, 1, 2, 3, 4, 5, 6], opens: "09:30", closes: "20:00" }],
    holidayNotes: ["24 and 31 December: open until 16:00", "25 December: closed"],
    services: ["rental", "boot-fitting"],
    events: [
      {
        id: "kids-navigation",
        title: "Map and compass for kids",
        kind: "workshop",
        date: "Sat 17 January, 14:00",
        description: "A hands-on hour for ages 8 to 12. Grown-ups welcome to join in.",
        spotsLeft: 3,
        priceCents: 500,
      },
    ],
    team: [
      { name: "Sofia Marchetti", role: "Store manager", specialties: ["Family camping"] },
      { name: "Dan Whitlow", role: "Boot fitter", specialties: ["Trail running"] },
    ],
    popularSlugs: [
      "hollin-basecamp-6-tent",
      "ollvan-scout-14-kids",
      "ollvan-dash-trail-runner",
      "hollin-camp-mug",
    ],
    transit: ["Bus 12 and X4 to Elderbank Retail Park"],
    parking: "Free parking at the retail park, 600 spaces.",
    directions: {
      car: {
        duration: "Free parking",
        steps: ["Leave the ring road at junction 4", "Follow signs for Elderbank Retail Park"],
      },
      train: {
        duration: "Bus from the station",
        steps: ["Take the X4 from Elderbank Central", "Get off at the retail park, 9 minutes"],
      },
      bike: {
        duration: "Racks at unit 7",
        steps: ["Use the cycle path along Elder Road", "Racks are beside the entrance"],
      },
    },
  },
  {
    id: "fellside",
    name: "Fellside",
    region: "north",
    street: "41 Market Street",
    postcode: "4570",
    town: "Fellside",
    phone: "0555 421 090",
    distanceKm: 24.5,
    map: { x: 26, y: 14 },
    hours: [{ label: "Tue–Sat", days: [2, 3, 4, 5, 6], opens: "09:00", closes: "17:30" }],
    holidayNotes: ["Closed from 24 December to 1 January"],
    services: ["repair", "boot-fitting"],
    events: [],
    team: [
      { name: "Gwen Ashby", role: "Store manager", specialties: ["Scrambling", "Navigation"] },
    ],
    popularSlugs: [
      "sorrel-peak-scramble-approach",
      "sorrel-peak-vertex-harness",
      "hollin-grid-fleece",
      "sorrel-peak-trail-28",
    ],
    transit: ["Bus 555 to Market Square"],
    parking: "Market Square car park, 2 minutes on foot.",
    directions: {
      car: {
        duration: "Market Square car park",
        steps: ["Follow the R591 into Fellside", "Park at Market Square"],
      },
      train: {
        duration: "Bus from Quarnby",
        steps: ["Take bus 555 from Quarnby station", "Get off at Market Square"],
      },
      bike: {
        duration: "Racks on Market Street",
        steps: ["Follow the valley route into town", "Racks are outside the post office"],
      },
    },
  },
  {
    id: "brookmoor",
    name: "Brookmoor",
    region: "west",
    street: "2 Station Road",
    postcode: "4720",
    town: "Brookmoor",
    phone: "0555 640 115",
    distanceKm: 38.2,
    map: { x: 12, y: 54 },
    hours: [{ label: "Mon–Sat", days: [1, 2, 3, 4, 5, 6], opens: "09:00", closes: "18:00" }],
    holidayNotes: ["25 and 26 December: closed"],
    services: ["rental", "repair"],
    events: [
      {
        id: "bothy-night",
        title: "Bothy night: stories from the hills",
        kind: "meetup",
        date: "Fri 30 January, 19:00",
        description: "Bring a story and a mug. Tea and cake from the café next door.",
        spotsLeft: 20,
        priceCents: 0,
      },
    ],
    team: [
      { name: "Rhys Morgan", role: "Store manager", specialties: ["Wild camping"] },
      { name: "Elin Price", role: "Advisor", specialties: ["Sleeping bags", "Down care"] },
    ],
    popularSlugs: [
      "tarnwick-alpine-minus-10-bag",
      "brackfell-loft-down-jacket",
      "tarnwick-ridge-1-tent",
      "brackfell-flat-tarp",
    ],
    transit: ["Brookmoor station, opposite the store"],
    parking: "Station car park, paid.",
    directions: {
      car: {
        duration: "Station car park",
        steps: ["Follow signs for Brookmoor station", "Use the station car park"],
      },
      train: {
        duration: "1 min walk",
        steps: ["The store is across the road from the station entrance"],
      },
      bike: { duration: "Station racks", steps: ["Use the racks at the station forecourt"] },
    },
  },
  {
    id: "fennmoor",
    name: "Fennmoor Outlet",
    region: "east",
    street: "Fennmoor Arcade, Level 1",
    postcode: "4815",
    town: "Fennmoor",
    phone: "0555 905 377",
    distanceKm: 52.0,
    label: "Outlet",
    map: { x: 70, y: 66 },
    hours: [{ label: "Mon–Sun", days: [0, 1, 2, 3, 4, 5, 6], opens: "10:00", closes: "20:00" }],
    holidayNotes: ["Opening hours follow the Fennmoor Arcade over the holidays"],
    services: ["rental"],
    events: [],
    team: [{ name: "Callum Reid", role: "Store manager", specialties: ["Last season's deals"] }],
    popularSlugs: [
      "ollvan-flow-12",
      "hollin-grid-fleece",
      "brackfell-pocket-stove",
      "ollvan-dash-trail-runner",
    ],
    transit: ["Fennmoor bus station, inside the centre"],
    parking: "Fennmoor Arcade car park, first 3 hours free.",
    directions: {
      car: {
        duration: "Centre car park",
        steps: [
          "Follow signs for the Fennmoor Arcade",
          "Park on level 1 and take the north entrance",
        ],
      },
      train: {
        duration: "8 min walk",
        steps: ["Leave Fennmoor station by the main exit", "Follow the signs to the centre"],
      },
      bike: {
        duration: "Racks at the north entrance",
        steps: ["Use the cycle lane on Weaver Road", "Racks are at the north entrance"],
      },
    },
  },
];

export function getStore(id: string): StoreDetails | undefined {
  return stores.find((store) => store.id === id);
}

export function getWeek(
  store: StoreDetails,
): { day: number; label: string; hours: string | null }[] {
  return [1, 2, 3, 4, 5, 6, 0].map((day) => {
    const slot = store.hours.find((entry) => entry.days.includes(day));
    return {
      day,
      label: weekdays[day] ?? "",
      hours: slot ? `${slot.opens}–${slot.closes}` : null,
    };
  });
}

export const appointmentDays = [
  "Mon 12 Jan",
  "Tue 13 Jan",
  "Wed 14 Jan",
  "Thu 15 Jan",
  "Fri 16 Jan",
  "Sat 17 Jan",
];

export const appointmentTimes = ["09:30", "10:30", "11:30", "14:00", "15:00", "16:30"];
