import { styled } from "@yak/react";
import { SummaryRow } from "@example/cart";
import { breakpoints, spacing } from "@example/theme";
import { Divider } from "@example/ui";
import { getOrderSubtotal, getOrderTotal, type Order } from "./accountData";

export function OrderTotals({ order }: { order: Order }) {
  const itemCount = order.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Wrapper aria-label="Order total">
      <dl>
        <SummaryRow label={`Subtotal (${itemCount} items)`} amount={getOrderSubtotal(order)} />
        <SummaryRow label="Delivery" amount={order.deliveryFee} />
        {order.voucher > 0 && <SummaryRow label="Voucher" amount={order.voucher} negative />}
      </dl>
      <Divider />
      <dl>
        <SummaryRow label="Total incl. VAT" amount={getOrderTotal(order)} strong />
      </dl>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  width: 100%;
  margin: 0;

  dl {
    margin: 0;
  }

  ${breakpoints.md} {
    max-width: 360px;
    margin-left: auto;
  }
`;
