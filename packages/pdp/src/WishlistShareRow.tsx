import { styled } from "@yak/react";
import { type Product, getProductsByCategory } from "@example/data";
import { CompareButton, WishlistButton } from "@example/product";
import { breakpoints, focusRing, spacing } from "@example/theme";
import { ShareButton } from "./ShareButton";

export function WishlistShareRow({ product }: { product: Product }) {
  const canCompare = getProductsByCategory(product.category).length > 1;
  return (
    <Row aria-label="Save or share" $columns={canCompare ? 3 : 2}>
      <WishlistButton productSlug={product.slug} />
      {canCompare && <CompareButton productSlug={product.slug} />}
      <ShareButton title={product.name} path={`/product/${product.slug}`} />
    </Row>
  );
}

const Row = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, auto);
  justify-content: start;
  align-items: center;
  gap: ${spacing.sm};

  & button {
    ${focusRing};
  }

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;
