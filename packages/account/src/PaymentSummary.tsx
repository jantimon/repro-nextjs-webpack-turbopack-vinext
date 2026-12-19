import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { formatDate, type Order, type PaymentMethod } from "./accountData";

const methodMarks: Record<PaymentMethod, string> = {
  card: "Card",
  wallet: "Wallet",
  invoice: "Invoice",
  giftCard: "Gift card",
};

export function PaymentSummary({ order }: { order: Order }) {
  const { method, detail, paidAt } = order.payment;
  const awaitingPayment = method === "invoice" && order.status === "processing";

  return (
    <section aria-labelledby="payment-title">
      <h3 id="payment-title">Payment</h3>
      <Mark>{methodMarks[method]}</Mark>
      <Paid>
        {detail}
        <br />
        {awaitingPayment ? "Payment due 30 days after delivery" : `Paid on ${formatDate(paidAt)}`}
      </Paid>
    </section>
  );
}

const Mark = styled.span`
  ${surface};
  display: inline-block;
  min-width: 64px;
  margin-bottom: ${spacing.xs};
  padding: ${spacing.xxs} ${spacing.sm};
  color: ${colors.text};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  text-align: center;
`;

const Paid = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
