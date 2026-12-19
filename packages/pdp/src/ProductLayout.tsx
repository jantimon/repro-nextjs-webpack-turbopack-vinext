import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, layout, spacing } from "@example/theme";
import { BuyBox } from "./BuyBox";
import { Gallery } from "./Gallery";

export function ProductLayout({ product }: { product: Product }) {
  return (
    <Columns>
      <Gallery product={product} />
      <BuyColumn>
        <BuyBox product={product} />
      </BuyColumn>
    </Columns>
  );
}

const Columns = styled.div`
  display: grid;
  gap: ${spacing.xl};
  margin-bottom: ${spacing.xxxl};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: ${spacing.xxl};
  }

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  }
`;

const BuyColumn = styled.div`
  min-width: 0;

  ${breakpoints.lg} {
    position: sticky;
    top: calc(${layout.headerHeight} + ${spacing.lg});
    align-self: start;
  }
`;
