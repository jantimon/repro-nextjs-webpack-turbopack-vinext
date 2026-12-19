import { styled } from "@yak/react";
import { type Product, products } from "@example/data";
import { ProductGrid } from "@example/product";
import { fontSize, fontWeight, spacing } from "@example/theme";

const MAX_SIMILAR = 4;

export function SimilarProducts({ product }: { product: Product }) {
  const similar = products
    .filter((other) => other.slug !== product.slug)
    .filter((other) => other.category === product.category || other.brand === product.brand)
    .sort(
      (first, second) =>
        Number(second.category === product.category) - Number(first.category === product.category),
    )
    .slice(0, MAX_SIMILAR);

  if (similar.length === 0) {
    return null;
  }
  return (
    <Wrapper aria-labelledby="similar-title">
      <h2 id="similar-title">Similar products</h2>
      <ProductGrid products={similar} />
    </Wrapper>
  );
}

const Wrapper = styled.section`
  margin-block: ${spacing.xxxl};

  & > h2 {
    margin-bottom: ${spacing.lg};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }
`;
