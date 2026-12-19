import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { discountPercent, type Product } from "@example/data";
import { spacing } from "@example/theme";
import { Badge } from "@example/ui";
import { SustainabilityTag } from "./SustainabilityTag";

const MAX_BADGES = 2;

export function ProductTileBadges({ product }: { product: Product }) {
  const badges: { key: string; badge: ReactNode }[] = [];

  if (product.previousPrice !== undefined && product.previousPrice > product.price) {
    const percent = discountPercent(product.price, product.previousPrice);
    badges.push({ key: "sale", badge: <Badge tone="sale">−{percent}%</Badge> });
  }
  if (product.tags.includes("new")) {
    badges.push({ key: "new", badge: <Badge tone="accent">New</Badge> });
  }
  if (product.tags.includes("bestseller")) {
    badges.push({ key: "bestseller", badge: <Badge>Bestseller</Badge> });
  }
  if (product.tags.includes("eco")) {
    badges.push({ key: "eco", badge: <SustainabilityTag /> });
  }

  const visible = badges.slice(0, MAX_BADGES);
  if (visible.length === 0) {
    return null;
  }

  return (
    <List $stacked={visible.length > 1}>
      {visible.map(({ key, badge }) => (
        <li key={key}>{badge}</li>
      ))}
    </List>
  );
}

const List = styled.ul<{ $stacked: boolean }>`
  position: absolute;
  top: ${spacing.lg};
  left: ${spacing.lg};
  display: flex;
  flex-direction: ${({ $stacked }) => ($stacked ? "column" : "row")};
  align-items: flex-start;
  gap: ${spacing.xs};
`;
