import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { ProductCarousel } from "@example/product";
import { spacing } from "@example/theme";
import { getMatchingProducts } from "./productExtras";

export function CompleteTheLook({ product }: { product: Product }) {
  const matches = getMatchingProducts(product).filter((match) => match.stock > 0);
  if (matches.length < 2) {
    return null;
  }
  return (
    <Wrapper>
      <ProductCarousel title={`Goes with the ${product.name}`} products={matches} />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-block: ${spacing.xxl};
`;
