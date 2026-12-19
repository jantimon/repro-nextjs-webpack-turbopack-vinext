import { styled } from "@yak/react";
import { useCart, useLocalStorage } from "@example/data";
import { LoyaltyPoints } from "@example/product";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { DefinitionList, Divider } from "@example/ui";
import { CheckoutButton } from "./CheckoutButton";
import { Instalments } from "./Instalments";
import { getCartSubtotal, getDeliveryFee } from "./serviceData";
import { SummaryRow } from "./SummaryRow";
import { type AppliedCode, redeemCode } from "./voucherData";
import { VoucherField } from "./VoucherField";

export function OrderSummary() {
  const { lines, itemCount } = useCart();
  const [codes, setCodes] = useLocalStorage<AppliedCode[]>("checkout-codes", []);
  const subtotal = getCartSubtotal(lines);
  const delivery = getDeliveryFee(subtotal);
  const discount = Math.min(
    subtotal,
    codes.reduce((sum, entry) => sum + entry.amount, 0),
  );
  const total = subtotal + delivery - discount;

  const applyCode = (code: string) => {
    const result = redeemCode(code, subtotal, codes);
    if ("error" in result) {
      return result.error;
    }
    setCodes([...codes, result.applied]);
    return null;
  };

  return (
    <Panel>
      <Title>Order summary</Title>
      <dl>
        <SummaryRow label={`Subtotal (${itemCount} items)`} amount={subtotal} />
        <SummaryRow label="Delivery" amount={delivery} />
        {codes.map((entry) => (
          <SummaryRow key={entry.code} label={entry.label} amount={entry.amount} negative />
        ))}
        <SummaryRow label="Total incl. VAT" amount={total} strong />
      </dl>
      <LoyaltyPoints amount={total} />
      <Instalments total={total} />
      <VoucherField
        applied={codes}
        onApply={applyCode}
        onRemove={(code) => setCodes(codes.filter((entry) => entry.code !== code))}
      />
      <CheckoutButton fullWidth />
      <Divider label="Good to know" />
      <DefinitionList
        dense
        items={[
          { term: "Delivery", value: "1–3 working days, or pick up in store" },
          { term: "Payment", value: "Card, invoice, bank transfer or instalments" },
        ]}
      />
      <Note>Prices include VAT. One voucher per order; gift cards can be combined.</Note>
    </Panel>
  );
}

const Panel = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  ${breakpoints.lg} {
    padding: ${spacing.xl};
  }
`;

const Title = styled.h2`
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};
`;

const Note = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
