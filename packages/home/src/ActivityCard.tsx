import Link from "next/link";
import { css, styled } from "@yak/react";
import { formatPrice, type Product } from "@example/data";
import { colors, fontSize, motion, radius, spacing } from "@example/theme";
import { Card } from "@example/ui";
import type { Activity } from "./homeContent";

const glyphs: Record<Activity["id"], string> = {
  hiking: "m3 20 6-11 4 6 3-4 5 9H3Z",
  camping: "M12 4 3 20h18L12 4Zm0 6-3 10m3-10 3 10",
  "trail-running": "M13 4a2 2 0 1 0 0 .1M9 21l3-6-3-3 3-4 3 3 3 1M6 11l3-3",
  climbing: "M8 3v18M16 3v18M8 8h8M8 14h8",
};

type ActivityCardProps = {
  activity: Activity;
  products: Product[];
};

export function ActivityCard({ activity, products }: ActivityCardProps) {
  const hasSale = products.some((product) => product.previousPrice !== undefined);

  return (
    <Card>
      <Glyph $sale={hasSale}>
        <svg viewBox="0 0 24 24" width={28} height={28} aria-hidden>
          <path d={glyphs[activity.id]} />
        </svg>
      </Glyph>
      <h3>{activity.label}</h3>
      <p>{activity.tip}</p>
      <Picks aria-label={`Our picks for ${activity.label.toLowerCase()}`}>
        {products.map((product) => (
          <li key={product.slug}>
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
            <span>
              {product.previousPrice !== undefined && <s>{formatPrice(product.previousPrice)}</s>}{" "}
              {formatPrice(product.price)}
            </span>
          </li>
        ))}
      </Picks>
    </Card>
  );
}

const Glyph = styled.span<{ $sale: boolean }>`
  display: inline-grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: ${spacing.sm};
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${({ $sale }) => ($sale ? colors.sale : colors.primary)};
  transition: transform ${motion.normal};

  ${({ $sale }) =>
    $sale &&
    css`
      background: ${colors.accentSubtle};
    `}

  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linejoin: round;
  }

  ${Card}:hover & {
    transform: rotate(-8deg);
  }
`;

const Picks = styled.ul`
  display: grid;
  gap: ${spacing.xs};
  margin-top: ${spacing.md};
  font-size: ${fontSize.sm};

  li {
    display: flex;
    justify-content: space-between;
    gap: ${spacing.md};
    padding-top: ${spacing.xs};
    border-top: 1px solid ${colors.border};
  }
`;
