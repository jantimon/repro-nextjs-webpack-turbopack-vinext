export type ChatAuthor = "advisor" | "me";

export type ChatEntry = { id: string; author: ChatAuthor; text: string; time: string };

export const advisor = { name: "Mira Holt", role: "Gear advisor, Cairnline workshop" };

export const chatGreeting: ChatEntry[] = [
  {
    id: "greeting-1",
    author: "advisor",
    text: "Hi, I am Mira from the Cairnline workshop.",
    time: "",
  },
  {
    id: "greeting-2",
    author: "advisor",
    text: "Ask me about sizes, tents, boots or your order. I usually reply within a few minutes.",
    time: "",
  },
];

export const quickReplies = [
  "Where is my order?",
  "Which tent size do I need?",
  "Can I return worn boots?",
];

const cannedReplies: { keyword: RegExp; text: string }[] = [
  {
    keyword: /order|parcel|delivery/i,
    text: "Send me your order number and I will look it up. You find it in your confirmation email.",
  },
  {
    keyword: /tent|sleep/i,
    text: "For two people with packs inside, take a 3-person tent. For fast trips a 2-person tent is enough.",
  },
  {
    keyword: /return|boots?/i,
    text: "Boots worn indoors only can be returned within 30 days. After a hike we check them in the workshop first.",
  },
];

export function getAdvisorReply(question: string): string {
  return (
    cannedReplies.find((reply) => reply.keyword.test(question))?.text ??
    "Thanks! I will check this and get back to you in a moment."
  );
}

export const chatHours = [
  { label: "Mon–Fri", days: [1, 2, 3, 4, 5], opens: "08:00", closes: "20:00" },
  { label: "Sat", days: [6], opens: "09:00", closes: "17:00" },
];

export type CookiePurpose = {
  id: "necessary" | "preferences" | "statistics" | "marketing";
  title: string;
  description: string;
  details: string;
  required: boolean;
};

export const cookiePurposes: CookiePurpose[] = [
  {
    id: "necessary",
    title: "Necessary",
    description: "Cart, sign-in and security. The shop does not work without them.",
    details: "Session cookie, cart contents, sign-in token, load balancer. Stored up to 30 days.",
    required: true,
  },
  {
    id: "preferences",
    title: "Preferences",
    description: "Remember your country, language and recently viewed products.",
    details: "Country and language choice, recently viewed list. Stored up to 12 months.",
    required: false,
  },
  {
    id: "statistics",
    title: "Statistics",
    description: "Anonymous page views that help us improve search and navigation.",
    details: "Page views and clicks without your name or email. Stored up to 13 months.",
    required: false,
  },
  {
    id: "marketing",
    title: "Marketing",
    description: "Show you Cairnline offers on other websites.",
    details: "Ad partners receive a random ID, never your name. Stored up to 90 days.",
    required: false,
  },
];

export type CookieConsent = Record<CookiePurpose["id"], boolean>;

export const COOKIE_CONSENT_KEY = "cookie-consent";

export type Country = {
  code: "vm" | "av" | "sv" | "ol" | "km" | "tv";
  name: string;
  languages: string[];
  currency: string;
};

export const countries: Country[] = [
  {
    code: "vm",
    name: "Velmora",
    languages: ["English", "Deutsch", "Français"],
    currency: "EUR",
  },
  { code: "av", name: "Arvenne", languages: ["Deutsch", "English"], currency: "EUR" },
  { code: "sv", name: "Selvia", languages: ["Deutsch", "English"], currency: "EUR" },
  { code: "ol", name: "Orlesse", languages: ["Français", "English"], currency: "EUR" },
  { code: "km", name: "Kessmark", languages: ["Italiano", "English"], currency: "EUR" },
  { code: "tv", name: "Tavren", languages: ["Nederlands", "English"], currency: "EUR" },
];
