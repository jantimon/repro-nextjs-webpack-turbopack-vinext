import { formatPrice } from "@example/data";

export type RedeemableCode = {
  code: string;
  kind: "voucher" | "giftCard";
  label: string;
  percent?: number;
  /** Fixed value in cents. */
  amount?: number;
  minimumSubtotal?: number;
};

/** A code the customer has added to the order, with the value it takes off. */
export type AppliedCode = { code: string; label: string; amount: number };

export const redeemableCodes: RedeemableCode[] = [
  { code: "TRAIL10", kind: "voucher", label: "10% off your order", percent: 10 },
  {
    code: "FIRSTCAMP",
    kind: "voucher",
    label: "€10 off from €50",
    amount: 1000,
    minimumSubtotal: 5000,
  },
  {
    code: "FIRSTTRIP10",
    kind: "voucher",
    label: "10% off your first order",
    percent: 10,
    minimumSubtotal: 8000,
  },
  { code: "WINTER15", kind: "voucher", label: "15% winter discount", percent: 15 },
  { code: "GC48217730", kind: "giftCard", label: "Gift card", amount: 5000 },
  { code: "GC19072264", kind: "giftCard", label: "Gift card", amount: 2500 },
];

export function normalizeCode(code: string): string {
  return code.replace(/[\s-]/g, "").toUpperCase();
}

export function findRedeemableCode(code: string): RedeemableCode | undefined {
  const normalized = normalizeCode(code);
  return redeemableCodes.find((entry) => entry.code === normalized);
}

/** Checks a code against the cart and the codes already applied; returns an error or the value. */
export function redeemCode(
  code: string,
  subtotal: number,
  applied: AppliedCode[],
): { error: string } | { applied: AppliedCode } {
  const entry = findRedeemableCode(code);
  if (!entry) {
    return { error: "We do not know this code. Check the spelling and try again." };
  }
  if (applied.some((item) => item.code === entry.code)) {
    return { error: "This code is already on your order." };
  }
  const hasVoucher = applied.some((item) => findRedeemableCode(item.code)?.kind === "voucher");
  if (entry.kind === "voucher" && hasVoucher) {
    return { error: "Only one voucher per order. Gift cards can be combined." };
  }
  if (entry.minimumSubtotal && subtotal < entry.minimumSubtotal) {
    return { error: `This voucher applies from ${formatPrice(entry.minimumSubtotal)}.` };
  }
  const amount = entry.percent
    ? Math.round((subtotal * entry.percent) / 100)
    : Math.min(entry.amount ?? 0, subtotal);
  const label = entry.kind === "giftCard" ? `Gift card ${entry.code.slice(-4)}` : entry.label;
  return { applied: { code: entry.code, label, amount } };
}
