import type { IconName } from "@example/ui";

export type HelpTopic = "shopping" | "delivery" | "returns";

export type FaqItem = {
  id: string;
  topic: HelpTopic;
  question: string;
  answer: string;
};

export const helpTopics: { id: HelpTopic; label: string }[] = [
  { id: "shopping", label: "Shopping" },
  { id: "delivery", label: "Delivery" },
  { id: "returns", label: "Returns" },
];

export const faqItems: FaqItem[] = [
  {
    id: "sizes",
    topic: "shopping",
    question: "How do I find my size?",
    answer:
      "Every clothing and footwear page has a size chart. If you are between two sizes, our advisors recommend the larger one for layering.",
  },
  {
    id: "advice",
    topic: "shopping",
    question: "Can I get advice before I buy?",
    answer:
      "Yes. Call or chat with our gear advisors, or book a free pack and boot fitting in any of our stores.",
  },
  {
    id: "payment",
    topic: "shopping",
    question: "Which payment methods can I use?",
    answer: "Card, wallet, bank transfer and invoice. Invoice is available from your second order.",
  },
  {
    id: "delivery-time",
    topic: "delivery",
    question: "When will my order arrive?",
    answer:
      "Items marked 'Delivered tomorrow' arrive the next working day if you order before 6 pm. Other items show their delivery time on the product page.",
  },
  {
    id: "delivery-cost",
    topic: "delivery",
    question: "How much does delivery cost?",
    answer: "Delivery is free from €50. Below that we charge €4.90 per order.",
  },
  {
    id: "click-collect",
    topic: "delivery",
    question: "Can I collect my order in a store?",
    answer: "Choose a store at checkout. We send you a message as soon as your order is ready.",
  },
  {
    id: "return-period",
    topic: "returns",
    question: "How long do I have to return an item?",
    answer: "30 days from delivery. Club members get 100 days.",
  },
  {
    id: "return-how",
    topic: "returns",
    question: "How do I send something back?",
    answer:
      "Print the return label from your account, or bring the item to any store. Refunds reach your account within five working days.",
  },
  {
    id: "repair",
    topic: "returns",
    question: "My tent is damaged. Can you repair it?",
    answer:
      "Our repair workshop fixes poles, zips and seams. Bring the tent to a store and we give you a quote within a week.",
  },
];

export type OpeningSlot = {
  label: string;
  /** Days of the week, 0 = Sunday. */
  days: number[];
  opens: string;
  closes: string;
};

export const advisorHours: OpeningSlot[] = [
  { label: "Mon–Fri", days: [1, 2, 3, 4, 5], opens: "08:00", closes: "20:00" },
  { label: "Sat", days: [6], opens: "09:00", closes: "17:00" },
];

export type Store = {
  id: string;
  name: string;
  street: string;
  city: string;
  services: string[];
  hours: OpeningSlot[];
};

export const stores: Store[] = [
  {
    id: "brindlewick",
    name: "Cairnline Brindlewick",
    street: "14 Mill Lane",
    city: "Brindlewick",
    services: ["Boot fitting", "Tent repair", "Click & collect"],
    hours: [
      { label: "Mon–Fri", days: [1, 2, 3, 4, 5], opens: "09:30", closes: "19:00" },
      { label: "Sat", days: [6], opens: "09:00", closes: "18:00" },
    ],
  },
  {
    id: "harbour",
    name: "Cairnline Harbour Street",
    street: "3 Harbour Street",
    city: "Eastmere",
    services: ["Climbing wall", "Pack fitting", "Click & collect"],
    hours: [
      { label: "Mon–Sat", days: [1, 2, 3, 4, 5, 6], opens: "10:00", closes: "19:00" },
      { label: "Sun", days: [0], opens: "11:00", closes: "16:00" },
    ],
  },
];

export const servicePromises: { icon: IconName; title: string; text: string }[] = [
  { icon: "truck", title: "Free delivery from €50", text: "Next-day delivery on most items." },
  { icon: "check", title: "30-day returns", text: "100 days for Club members." },
  { icon: "store", title: "Advice in store", text: "Boot and pack fitting at no cost." },
  { icon: "mountain", title: "Tested outdoors", text: "Our staff use what we sell." },
];
