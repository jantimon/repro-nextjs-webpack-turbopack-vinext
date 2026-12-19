import Link from "next/link";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { BrandName, Price, ProductImage, Rating } from "@example/product";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineClamp2,
  radius,
  spacing,
} from "@example/theme";

type GearFinderResultProps = { products: Product[]; categoryName: string };

export function GearFinderResult({ products, categoryName }: GearFinderResultProps) {
  if (products.length === 0) {
    return <p>We have nothing in {categoryName.toLowerCase()} in stock right now.</p>;
  }

  return (
    <ul aria-label={`Recommended ${categoryName.toLowerCase()}`}>
      {products.map((product, index) => (
        <li key={product.slug}>
          <Row href={`/product/${product.slug}`}>
            <ProductImage category={product.category} name={product.name} />
            <div>
              {index === 0 && <Pick>Our pick</Pick>}
              <BrandName brand={product.brand} />
              <strong>{product.name}</strong>
              <p>{product.summary}</p>
              <Rating value={product.rating} count={product.reviewCount} />
            </div>
            <Price price={product.price} previousPrice={product.previousPrice} />
          </Row>
        </li>
      ))}
    </ul>
  );
}

const Row = styled(Link)`
  ${focusRing};
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) auto;
  align-items: start;
  gap: ${spacing.md};
  padding: ${spacing.md} 0;
  border-bottom: 1px solid ${colors.border};
  color: ${colors.text};
  text-decoration: none;

  & > div {
    display: grid;
    gap: ${spacing.xxs};
    font-size: ${fontSize.sm};
  }

  p {
    ${lineClamp2};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  &:hover strong {
    color: ${colors.primary};
  }
`;

const Pick = styled.span`
  justify-self: start;
  padding: 0 ${spacing.sm};
  border-radius: ${radius.pill};
  background: ${colors.successSubtle};
  color: ${colors.success};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
`;
