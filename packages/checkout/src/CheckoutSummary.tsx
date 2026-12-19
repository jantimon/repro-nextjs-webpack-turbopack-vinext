import { styled } from "@yak/react";
import { FreeShippingProgress, SummaryRow } from "@example/cart";
import { useCart } from "@example/data";
import { LoyaltyPoints } from "@example/product";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Divider } from "@example/ui";
import { SummaryLine } from "./SummaryLine";
import { useCheckoutTotals } from "./useCheckoutTotals";
import { VoucherEntry } from "./VoucherEntry";

export function CheckoutSummary() {
  const { itemCount } = useCart();
  const { items, subtotal, method, delivery, codes, setCodes, total } = useCheckoutTotals();

  return (
    <Panel>
      <Title>
        Your order <span>({itemCount})</span>
      </Title>
      <Lines>
        {items.map((item) => (
          <SummaryLine
            key={item.productSlug}
            product={item.product}
            quantity={item.quantity}
            color={item.color}
          />
        ))}
      </Lines>
      <Divider />
      <FreeShippingProgress subtotal={subtotal} />
      <dl>
        <SummaryRow label="Subtotal" amount={subtotal} />
        <SummaryRow label={method.name} amount={delivery} />
        {codes.map((entry) => (
          <SummaryRow key={entry.code} label={entry.label} amount={entry.amount} negative />
        ))}
        <SummaryRow label="Total incl. VAT" amount={total} strong />
      </dl>
      <VoucherEntry
        applied={codes}
        onApply={(entry) => setCodes([...codes, entry])}
        onRemove={(code) => setCodes(codes.filter((entry) => entry.code !== code))}
      />
      <LoyaltyPoints amount={total} />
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
  margin: 0;
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};

  & > span {
    color: ${colors.textMuted};
    font-weight: ${fontWeight.regular};
  }
`;

const Lines = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;
