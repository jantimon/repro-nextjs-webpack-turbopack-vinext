import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { ProductCarousel } from "@example/product";
import { spacing } from "@example/theme";
import { getAccessories } from "./productDetails";

export function AccessoriesSection({ product }: { product: Product }) {
  const accessories = getAccessories(product);
  if (accessories.length === 0) {
    return null;
  }
  return (
    <Wrapper>
      <ProductCarousel title="Goes well with it" products={accessories} />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-block: ${spacing.xxxl};
`;
