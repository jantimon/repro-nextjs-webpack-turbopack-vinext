import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { RatingLink } from "@example/product";
import { breakpoints, fontSize, fontWeight, lineHeight, spacing } from "@example/theme";
import { BrandLine } from "./BrandLine";
import { ProductBadgeRow } from "./ProductBadgeRow";
import { ProductMeta } from "./ProductMeta";

export function ProductTitle({ product }: { product: Product }) {
  return (
    <Header>
      <BrandLine brand={product.brand} />
      <Title>{product.name}</Title>
      <ProductBadgeRow product={product} />
      <RatingLink
        value={product.rating}
        count={product.reviewCount}
        href={`/product/${product.slug}/reviews`}
      />
      <ProductMeta product={product} />
    </Header>
  );
}

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

const Title = styled.h1`
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  ${breakpoints.md} {
    font-size: ${fontSize.xxl};
  }
`;
