import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { Section } from "@example/ui";
import { isOpenOrder, orders } from "./accountData";
import { OrderRow } from "./OrderRow";

const recentCount = 3;

export function RecentOrders() {
  const recent = [...orders]
    .sort((first, second) => second.placedAt.localeCompare(first.placedAt))
    .slice(0, recentCount);
  const openOrders = orders.filter(isOpenOrder).length;

  return (
    <Section title="Recent orders" action={{ label: "All orders", href: "/account/orders" }}>
      {openOrders > 0 && (
        <Summary>
          {pluralize(openOrders, "order is", "orders are")} on the way. We send an email as soon as
          a parcel leaves our warehouse.
        </Summary>
      )}
      {recent.length === 0 ? (
        <Summary>
          You have not ordered anything yet. Your orders show up here as soon as you place one.
        </Summary>
      ) : (
        <List>
          {recent.map((order) => (
            <li key={order.id}>
              <OrderRow order={order} />
            </li>
          ))}
        </List>
      )}
    </Section>
  );
}

const Summary = styled.p`
  margin: 0 0 ${spacing.md};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    gap: ${spacing.md};
  }
`;
