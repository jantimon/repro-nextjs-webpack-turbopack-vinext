import type { CategoryId } from "@example/data";

type AdviceSection = { heading: string; text: string };
type FaqEntry = { question: string; answer: string };

export const categoryIntros: Record<CategoryId, string> = {
  tents:
    "From one-person shelters under 1.2 kg to six-berth tunnel tents with a standing-height porch. Every tent we sell is pitched by our staff before it goes on the shelf, and the weights we list are measured with pegs and guylines included.",
  backpacks:
    "Daypacks for a morning on the ridge, trekking packs for a week in the hills, and small packs that fit children from age four. Book a free fitting in store, or use our back-length guide to order the right size online.",
  clothing:
    "Rain shells, insulation, fleece and base layers that work together as one system. Most jackets come in regular and long cuts, and all of them can be reproofed at our stores.",
  footwear:
    "Hiking boots, trail runners and approach shoes. Order two sizes and return the one that does not fit: returns of unworn shoes are always free.",
  cooking:
    "Canister and liquid-fuel stoves, pots, mugs and the small things that make a hot meal outside easy. Gas canisters can only be collected in store.",
  sleeping:
    "Sleeping bags for every season, pads from 300 g to car-camping comfort, and liners that add a few degrees. Temperature ratings follow the VN 13537 standard.",
  climbing:
    "Harnesses, ropes, helmets and hardware for the wall, the crag and the mountain. All safety gear is new stock with full manufacturer traceability.",
  water:
    "Bottles, filters and dry bags. Our filters are tested against the bacteria and protozoa you meet in mountain streams.",
};

export const buyingAdvice: Record<CategoryId, AdviceSection[]> = {
  tents: [
    {
      heading: "How many people?",
      text: "Tent sizes assume people lying shoulder to shoulder. If you carry a lot of kit or are taller than 1.85 m, go one size up.",
    },
    {
      heading: "Freestanding or tunnel?",
      text: "Freestanding tents pitch on rock and sand. Tunnel tents give more room for their weight but need good pegging ground.",
    },
    {
      heading: "Season rating",
      text: "Three-season tents suit spring to autumn. For snow load and winter storms choose a four-season model with more poles.",
    },
  ],
  backpacks: [
    {
      heading: "Measure your back",
      text: "Back length runs from the bone at the base of your neck to the top of your hip bones. It matters more than your height.",
    },
    {
      heading: "Volume",
      text: "Up to 30 litres for day hikes, 40 to 55 litres for hut trips, and 60 litres or more for camping with a tent.",
    },
  ],
  clothing: [
    {
      heading: "The three layers",
      text: "A base layer moves sweat away, a mid layer keeps warmth in, and a shell stops wind and rain. Add or remove layers as you go.",
    },
    {
      heading: "Waterproof ratings",
      text: "A hydrostatic head of 20,000 mm keeps out heavy rain. Breathability matters as much on steep climbs.",
    },
  ],
  footwear: [
    {
      heading: "Boot or shoe?",
      text: "Boots support the ankle under a heavy pack. Trail runners are lighter and dry faster on well-made paths.",
    },
    {
      heading: "Getting the fit right",
      text: "Try shoes in the afternoon with your hiking socks. Your toes should not touch the front on a downhill ramp.",
    },
  ],
  cooking: [
    {
      heading: "Canister or liquid fuel?",
      text: "Canister stoves are light and easy. Liquid-fuel stoves keep working in the cold and at altitude.",
    },
    {
      heading: "Pot size",
      text: "Plan on 0.5 litres per person for a one-pot meal, and a bit more if you also want a hot drink.",
    },
  ],
  sleeping: [
    {
      heading: "Comfort or limit?",
      text: "Buy for the comfort temperature. The limit rating is what a warm sleeper can stand, not where they sleep well.",
    },
    {
      heading: "Pad R-value",
      text: "The ground takes more heat than the air. Use an R-value of 3 for summer and 5 or more on snow.",
    },
  ],
  climbing: [
    {
      heading: "Indoor or outdoor?",
      text: "Gym harnesses are light with fixed leg loops. For the mountains choose adjustable legs and more gear loops.",
    },
    {
      heading: "Rope length",
      text: "A 60 m rope covers most single-pitch routes. Many newer crags need 70 m to lower off safely.",
    },
  ],
  water: [
    {
      heading: "Filter or tablets?",
      text: "Filters work straight away and remove grit. Tablets weigh almost nothing but need half an hour.",
    },
    {
      heading: "Keeping kit dry",
      text: "Pack liners and roll-top dry bags keep your sleeping bag dry even when the pack cover fails.",
    },
  ],
};

export const categoryFaqs: Record<CategoryId, FaqEntry[]> = {
  tents: [
    {
      question: "Do tents come with pegs?",
      answer: "Yes. Every tent ships with pegs and guylines. Spare pegs are sold in packs of six.",
    },
    {
      question: "Can I return a tent I pitched?",
      answer: "Yes, within 30 days, as long as it is clean and dry.",
    },
  ],
  backpacks: [
    {
      question: "Can I book a pack fitting?",
      answer:
        "Fittings are free and take about 20 minutes in any store. Bring the kit you plan to carry.",
    },
    {
      question: "Are packs waterproof?",
      answer: "Most are water-resistant only. Use a rain cover or a pack liner in wet weather.",
    },
  ],
  clothing: [
    {
      question: "How do I wash a rain jacket?",
      answer:
        "Use a technical wash at 30 °C, then tumble dry on low to restore the water repellency.",
    },
    {
      question: "Do you reproof jackets?",
      answer: "Yes, all stores reproof jackets while you wait for a small fee.",
    },
  ],
  footwear: [
    {
      question: "Are returns of shoes free?",
      answer: "Yes, for unworn shoes within 30 days.",
    },
    {
      question: "Do boots need breaking in?",
      answer: "Leather boots do. Wear them on a few short walks before a long day.",
    },
  ],
  cooking: [
    {
      question: "Can you ship gas canisters?",
      answer: "No. Canisters can be reserved online and collected in store.",
    },
    {
      question: "Which canisters fit my stove?",
      answer: "All stoves we sell take the common screw-thread canisters.",
    },
  ],
  sleeping: [
    {
      question: "How do I store a down bag?",
      answer:
        "Loose, in the large cotton sack that comes with it. Only use the stuff sack on trips.",
    },
    {
      question: "Can I wash a sleeping bag?",
      answer: "Yes, with a down or synthetic wash in a large front-loading machine.",
    },
  ],
  climbing: [
    {
      question: "How long does a rope last?",
      answer: "Up to ten years unused. With weekly use, replace it after two to three years.",
    },
    {
      question: "Can I return a harness?",
      answer: "Unused safety gear in its sealed bag can be returned within 30 days.",
    },
  ],
  water: [
    {
      question: "How often do I replace the filter?",
      answer: "When the flow slows down even after backflushing, usually after about 1,000 litres.",
    },
    {
      question: "Do filters remove viruses?",
      answer: "Hollow-fibre filters do not. Use tablets as well where viruses are a risk.",
    },
  ],
};
