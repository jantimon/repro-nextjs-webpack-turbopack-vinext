import Link from "next/link";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";
import { Badge, Icon, type IconName } from "@example/ui";
import { isOpenOrder, orders } from "./accountData";

export type AccountSection = "overview" | "orders" | "addresses" | "reviews" | "settings";

const items: { id: AccountSection; label: string; href: string; icon: IconName }[] = [
  { id: "overview", label: "Overview", href: "/account", icon: "user" },
  { id: "orders", label: "Orders and returns", href: "/account/orders", icon: "truck" },
  { id: "addresses", label: "Addresses", href: "/account/addresses", icon: "store" },
  { id: "reviews", label: "Your reviews", href: "/account/reviews", icon: "star" },
  { id: "settings", label: "Settings", href: "/account/settings", icon: "menu" },
];

export function AccountNav({ current }: { current: AccountSection }) {
  const openOrders = orders.filter(isOpenOrder).length;

  return (
    <nav aria-label="Your account">
      <List>
        {items.map((item) => (
          <li key={item.id}>
            <Item
              href={item.href}
              aria-current={item.id === current ? "page" : undefined}
              $active={item.id === current}
            >
              <Icon name={item.icon} />
              {item.label}
              {item.id === "orders" && openOrders > 0 && (
                <Badge tone="accent">{openOrders} open</Badge>
              )}
            </Item>
          </li>
        ))}
      </List>
    </nav>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Item = styled(Link)<{ $active: boolean }>`
  ${focusRing};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  color: ${({ $active }) => ($active ? colors.primary : colors.text)};
  font-size: ${fontSize.sm};
  text-decoration: none;
  transition: background-color ${motion.fast};

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $active }) =>
    $active &&
    css`
      background: ${colors.primarySubtle};
      font-weight: ${fontWeight.bold};
    `}
`;
