import type { IconName } from "@example/ui";

export const signInBenefits: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "truck",
    title: "Track your orders",
    text: "See where each parcel is and download invoices for every order.",
  },
  {
    icon: "star",
    title: "Collect club points",
    text: "Every euro you spend earns a point. 500 points become a €10 voucher.",
  },
  {
    icon: "check",
    title: "Check out faster",
    text: "Saved addresses and payment methods are filled in for you.",
  },
  {
    icon: "heart",
    title: "Keep your wishlist",
    text: "Plan trip lists on your phone and finish them on your laptop.",
  },
];

export type PasswordRule = { id: string; label: string; test: (password: string) => boolean };

export const passwordRules: PasswordRule[] = [
  { id: "length", label: "At least 10 characters", test: (password) => password.length >= 10 },
  {
    id: "case",
    label: "Upper and lower case letters",
    test: (password) => /[a-z]/.test(password) && /[A-Z]/.test(password),
  },
  { id: "digit", label: "At least one number", test: (password) => /\d/.test(password) },
  {
    id: "symbol",
    label: "At least one symbol, e.g. ! or #",
    test: (password) => /[^A-Za-z0-9]/.test(password),
  },
];

export type PasswordScore = 0 | 1 | 2 | 3 | 4;

export function getPasswordScore(password: string): PasswordScore {
  if (password.length === 0) {
    return 0;
  }
  const passed = passwordRules.filter((rule) => rule.test(password)).length;
  return Math.max(1, passed) as PasswordScore;
}

export const passwordScoreLabels: Record<PasswordScore, string> = {
  0: "Enter a password",
  1: "Weak",
  2: "Fair",
  3: "Good",
  4: "Strong",
};

export const clubWelcomePoints = 200;

export const registerNextSteps = [
  { title: "Confirm your email", text: "We have sent you a link. It is valid for 24 hours." },
  { title: "Add a delivery address", text: "Saves time at your first checkout." },
  { title: "Start a trip list", text: "Collect gear for your next tour in your wishlist." },
];

export const demoAccount = { email: "anna.berg@example.com", firstName: "Anna" };
