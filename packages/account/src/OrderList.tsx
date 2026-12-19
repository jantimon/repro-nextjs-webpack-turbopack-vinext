import { useState } from "react";
import { css, styled } from "@yak/react";
import { fontSize, spacing, truncate } from "@example/theme";
import { Button } from "@example/ui";
import { getOrderYear, type Order } from "./accountData";
import { OrderRow } from "./OrderRow";

const initialYears = 2;

export function OrderList({ orders }: { orders: Order[] }) {
  const [showAll, setShowAll] = useState(false);
  const years = [...new Set(orders.map(getOrderYear))].sort((first, second) => second - first);
  const visibleYears = showAll ? years : years.slice(0, initialYears);

  if (orders.length === 0) {
    return <p>No orders match your search. Try another year or status.</p>;
  }

  return (
    <Groups $collapsed={!showAll && years.length > initialYears}>
      {visibleYears.map((year) => (
        <section key={year} aria-labelledby={`orders-${year}`}>
          <h2 id={`orders-${year}`}>{year}</h2>
          <ul>
            {orders
              .filter((order) => getOrderYear(order) === year)
              .map((order) => (
                <li key={order.id}>
                  <OrderRow order={order} />
                </li>
              ))}
          </ul>
        </section>
      ))}
      {!showAll && years.length > initialYears && (
        <Button variant="secondary" onClick={() => setShowAll(true)}>
          Show older orders
        </Button>
      )}
    </Groups>
  );
}

const Groups = styled.div<{ $collapsed: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};

  h2 {
    ${truncate};
    margin: 0 0 ${spacing.sm};
    font-size: ${fontSize.lg};
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: ${spacing.sm};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ${({ $collapsed }) =>
    $collapsed &&
    css`
      align-items: flex-start;
      padding-bottom: ${spacing.lg};

      & > section {
        align-self: stretch;
      }
    `}
`;
