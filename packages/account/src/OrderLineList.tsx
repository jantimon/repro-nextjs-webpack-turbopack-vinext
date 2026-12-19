import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import type { Order } from "./accountData";
import { OrderLine } from "./OrderLine";

export function OrderLineList({ order }: { order: Order }) {
  const itemCount = order.lines.reduce((sum, line) => sum + line.quantity, 0);
  const returnable = order.status === "delivered" ? order.returnDaysLeft : undefined;

  return (
    <Wrapper aria-labelledby="order-lines-title">
      <header>
        <h2 id="order-lines-title">Items</h2>
        <span>{pluralize(itemCount, "item", "items")}</span>
      </header>
      <List>
        {order.lines.map((line) => (
          <OrderLine key={line.productSlug} line={line} returnDaysLeft={returnable} />
        ))}
      </List>
      {order.status === "returned" && (
        <p>These items were returned. The refund went back to the original payment method.</p>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: ${spacing.md};
  }

  h2 {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  header span,
  p {
    margin: 0;
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    gap: ${spacing.md};

    h2 {
      font-size: ${fontSize.xl};
    }
  }
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    margin-top: ${spacing.xs};
  }
`;
