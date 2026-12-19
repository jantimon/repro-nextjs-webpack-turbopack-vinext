import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { WeightLabel } from "@example/product";
import { breakpoints, colors, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { getProductExtras } from "./productExtras";
import { StatItem } from "./StatItem";

type ProductStatsBarProps = { product: Product };

export function ProductStatsBar({ product }: ProductStatsBarProps) {
  const { stats } = getProductExtras(product);
  const ultralight = product.category === "tents" && product.weightGrams < 1500;

  return (
    <Bar aria-label="At a glance">
      <StatItem icon={<Icon name="mountain" />} label="Weight" highlight={ultralight}>
        <WeightLabel grams={product.weightGrams} />
      </StatItem>
      <StatItem icon={<Icon name="plus" />} label="Packed size">
        {stats.packedSize}
      </StatItem>
      <StatItem icon={<Icon name="info" />} label="Season">
        {stats.season}
      </StatItem>
      {stats.warmth && (
        <StatItem icon={<Icon name="star" />} label="Warmth">
          {stats.warmth}
        </StatItem>
      )}
    </Bar>
  );
}

const Bar = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${spacing.md};
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  ${breakpoints.md} {
    grid-template-columns: repeat(4, 1fr);
    padding: ${spacing.lg};
  }
`;
