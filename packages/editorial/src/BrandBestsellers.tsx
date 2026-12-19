import { styled } from "@yak/react";
import { type Brand, products } from "@example/data";
import { spacing } from "@example/theme";
import { ProductGrid } from "@example/product";

type BrandBestsellersProps = { brand: Brand };

export function BrandBestsellers({ brand }: BrandBestsellersProps) {
  const bestsellers = products
    .filter((product) => product.brand === brand.name)
    .sort((first, second) => second.reviewCount - first.reviewCount)
    .slice(0, 4);

  if (bestsellers.length === 0) {
    return null;
  }

  return (
    <Section aria-labelledby="brand-bestsellers-title">
      <h2 id="brand-bestsellers-title">{brand.name} bestsellers</h2>
      <ProductGrid products={bestsellers} />
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};
`;
