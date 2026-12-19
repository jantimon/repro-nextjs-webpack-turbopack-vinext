import { styled } from "@yak/react";
import { getProduct, type Product } from "@example/data";
import { ProductGrid } from "@example/product";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { seasonPickSlugs } from "./homeContent";

type SeasonPicksProps = {
  title?: string;
  limit?: number;
};

export function SeasonPicks({ title = "Picked for winter", limit = 4 }: SeasonPicksProps) {
  const picks = seasonPickSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined && product.stock > 0)
    .slice(0, limit);

  if (picks.length === 0) {
    return null;
  }

  return (
    <Section aria-labelledby="season-picks-title">
      <h2 id="season-picks-title">{title}</h2>
      <p>Chosen by our store staff for cold, short days outside.</p>
      <ProductGrid products={picks} />
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  h2 {
    font-size: ${fontSize.xl};
  }

  ${breakpoints.md} {
    gap: ${spacing.md};

    h2 {
      font-size: ${fontSize.xxl};
    }
  }
`;
