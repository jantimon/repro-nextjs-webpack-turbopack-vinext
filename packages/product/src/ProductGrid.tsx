import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { ProductTile } from "./ProductTile";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <Grid>
      {products.map((product) => (
        <li key={product.id}>
          <ProductTile product={product} />
        </li>
      ))}
    </Grid>
  );
}

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.lg};
  }

  ${breakpoints.xl} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;
