export type HelpTopicId = "delivery" | "returns" | "payment" | "repairs" | "account" | "club";

export type HelpStep = { title: string; text: string };

export type HelpSection = {
  heading: string;
  body: string;
  steps?: HelpStep[];
  note?: { tone: "info" | "warning"; text: string };
};

export type VideoChapter = { seconds: number; title: string };

export type HelpTopic = {
  id: HelpTopicId;
  title: string;
  icon: "truck" | "check" | "cart" | "store" | "user" | "star";
  summary: string;
  intro: string;
  sections: HelpSection[];
  video?: { title: string; durationSeconds: number; chapters: VideoChapter[] };
  related: HelpTopicId[];
};

export const helpTopics: HelpTopic[] = [
  {
    id: "delivery",
    title: "Delivery",
    icon: "truck",
    summary: "Delivery times, costs and tracking your parcel.",
    intro: "Most orders leave our warehouse on the day you place them. Here is what happens next.",
    sections: [
      {
        heading: "Delivery times",
        body: "Items marked 'Delivered tomorrow' arrive the next working day if you order before 6 pm. Bulky items such as family tents take two to three working days.",
      },
      {
        heading: "Track your parcel",
        body: "You get a tracking link by email as soon as your parcel leaves us.",
        steps: [
          { title: "Open your orders", text: "Sign in and go to Account, then Orders." },
          {
            title: "Choose the order",
            text: "Orders on their way show the carrier and a tracking number.",
          },
          {
            title: "Follow the parcel",
            text: "Choose 'Track parcel' to see where it is and change the delivery day.",
          },
        ],
      },
      {
        heading: "Costs",
        body: "Delivery is free from €50. Below that we charge €4.90 per order. Collection in a store is always free.",
        note: { tone: "info", text: "Club members get free delivery on every order." },
      },
    ],
    video: {
      title: "Changing your delivery day",
      durationSeconds: 164,
      chapters: [
        { seconds: 0, title: "Find your order" },
        { seconds: 34, title: "Open the tracking page" },
        { seconds: 71, title: "Pick a new day" },
        { seconds: 118, title: "Send it to a store instead" },
      ],
    },
    related: ["returns", "account"],
  },
  {
    id: "returns",
    title: "Returns",
    icon: "check",
    summary: "Send something back or exchange a size.",
    intro: "You have 30 days from delivery to return an item, Club members 100 days.",
    sections: [
      {
        heading: "Start a return",
        body: "You can return without an account. Have your order number and email address ready.",
        steps: [
          { title: "Register the return", text: "Enter your order number and choose the items." },
          { title: "Print the label", text: "Or show the QR code at a drop-off point." },
          { title: "Hand it over", text: "At a drop-off point or in any of our stores." },
        ],
      },
      {
        heading: "Refunds",
        body: "We refund to the payment method you used, within five working days of receiving the item.",
        note: {
          tone: "warning",
          text: "Used tents and sleeping bags can only be returned if they are clean and dry.",
        },
      },
    ],
    related: ["delivery", "repairs"],
  },
  {
    id: "payment",
    title: "Payment",
    icon: "cart",
    summary: "Payment methods, invoices and instalments.",
    intro: "Pay by card, wallet, bank transfer or invoice.",
    sections: [
      {
        heading: "Pay by invoice",
        body: "Invoice is available from your second order. You have 30 days to pay.",
      },
      {
        heading: "Instalments",
        body: "Orders over €200 can be split into 3, 6 or 12 monthly payments. You choose the plan at checkout.",
        note: { tone: "info", text: "3 monthly payments are free of interest." },
      },
    ],
    related: ["account", "club"],
  },
  {
    id: "repairs",
    title: "Repairs",
    icon: "store",
    summary: "Repairs, warranty claims and spare parts.",
    intro:
      "Our workshops fix poles, zips, seams and soles, whether you bought the item from us or not.",
    sections: [
      {
        heading: "Bring it to a store",
        body: "Hand the item in at any store with a workshop. We give you a quote within a week.",
        steps: [
          {
            title: "Clean and dry",
            text: "Clean the item and let it dry so we can find the damage.",
          },
          { title: "Bring it in", text: "We note the damage with you and take photos." },
          {
            title: "Approve the quote",
            text: "We start once you agree. Most repairs take two weeks.",
          },
        ],
      },
      {
        heading: "Warranty",
        body: "Within the warranty period we repair or replace faulty products at no cost.",
        note: {
          tone: "warning",
          text: "Wear and tear and damage from use are not covered by the warranty.",
        },
      },
    ],
    video: {
      title: "Fixing a broken tent pole on the trail",
      durationSeconds: 151,
      chapters: [
        { seconds: 0, title: "What you need" },
        { seconds: 45, title: "Fitting the repair sleeve" },
        { seconds: 102, title: "Taping it in place" },
      ],
    },
    related: ["returns", "delivery"],
  },
  {
    id: "account",
    title: "Your account",
    icon: "user",
    summary: "Sign-in, addresses and your order history.",
    intro: "With an account you can track orders, save addresses and return items in a few clicks.",
    sections: [
      {
        heading: "Forgotten password",
        body: "Choose 'Forgotten password' on the sign-in page. We send you a link that works for one hour.",
      },
      {
        heading: "Delete your account",
        body: "Write to us through the contact form. We delete your data within 30 days, except what we must keep for tax reasons.",
      },
    ],
    related: ["club", "payment"],
  },
  {
    id: "club",
    title: "Cairnline Club",
    icon: "star",
    summary: "Points, member prices and 100-day returns.",
    intro: "Membership is free. You collect a point for every euro you spend.",
    sections: [
      {
        heading: "Using your points",
        body: "Every 500 points become a €10 voucher. Vouchers are valid for a year.",
      },
      {
        heading: "Member prices",
        body: "Look for the Club price on product pages. It applies automatically when you are signed in.",
      },
    ],
    related: ["account", "returns"],
  },
];

export function getHelpTopic(id: string): HelpTopic | undefined {
  return helpTopics.find((topic) => topic.id === id);
}

export const popularQuestions = [
  "Where is my parcel?",
  "Exchange a size",
  "Pay by invoice",
  "Repair a zip",
  "Club points",
];

export const topFaq: { id: string; question: string; answer: string }[] = [
  {
    id: "change-order",
    question: "Can I change my order after placing it?",
    answer:
      "Within 30 minutes, yes. Open the order in your account and choose 'Change'. After that it is already being packed.",
  },
  {
    id: "exchange",
    question: "How do I exchange a size?",
    answer:
      "Return the item and place a new order. That is the fastest way, and the new size is reserved for you right away.",
  },
  {
    id: "collect",
    question: "How long will a store keep my order?",
    answer: "Seven days from the message that it is ready. Ask in store if you need longer.",
  },
  {
    id: "abroad",
    question: "Do you deliver abroad?",
    answer:
      "We deliver to all neighbouring countries. Delivery takes three to five working days and costs €9.90.",
  },
];

export const contactHours = [
  { label: "Mon–Fri", days: [1, 2, 3, 4, 5], opens: "08:00", closes: "20:00" },
  { label: "Sat", days: [6], opens: "09:00", closes: "17:00" },
];

export const contactChannels: {
  id: "phone" | "chat" | "email" | "callback";
  title: string;
  detail: string;
  waitMinutes: number | null;
}[] = [
  { id: "phone", title: "Phone", detail: "0555 946 038", waitMinutes: 4 },
  { id: "chat", title: "Chat", detail: "With a gear advisor", waitMinutes: 1 },
  { id: "email", title: "Email", detail: "Answer within one working day", waitMinutes: null },
  { id: "callback", title: "Call back", detail: "Pick a time, we call you", waitMinutes: null },
];

export const serviceStatus: { title: string; text: string } | null = {
  title: "Delays in the north-west",
  text: "Snow is slowing down deliveries to some postcodes in the north-west. Parcels may arrive one or two days later than shown.",
};
