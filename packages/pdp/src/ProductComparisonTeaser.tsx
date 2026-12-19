import Link from "next/link";
import { styled } from "@yak/react";
import { type Product, formatWeight } from "@example/data";
import { CompareButton, Price, ProductImage } from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { getClosestProducts } from "./productExtras";

type ProductComparisonTeaserProps = { product: Product };

export function ProductComparisonTeaser({ product }: ProductComparisonTeaserProps) {
  const others = getClosestProducts(product);
  if (others.length === 0) {
    return null;
  }
  const lineUp = [product, ...others];
  const lightest = Math.min(...lineUp.map((item) => item.weightGrams));

  return (
    <section aria-labelledby="comparison-heading">
      <h2 id="comparison-heading">How it compares</h2>
      <Grid $columns={lineUp.length}>
        {lineUp.map((item) => (
          <Column key={item.slug} $current={item.slug === product.slug}>
            <ProductImage category={item.category} name={item.name} />
            {item.slug === product.slug ? (
              <strong>{item.name}</strong>
            ) : (
              <Link href={`/product/${item.slug}`}>{item.name}</Link>
            )}
            <Price price={item.price} previousPrice={item.previousPrice} />
            <dl>
              <dt>Weight</dt>
              <dd>
                {formatWeight(item.weightGrams)}
                {item.weightGrams === lightest && " · lightest"}
              </dd>
              <dt>Rating</dt>
              <dd>
                {item.rating.toFixed(1)} ({item.reviewCount})
              </dd>
            </dl>
            <CompareButton productSlug={item.slug} />
          </Column>
        ))}
      </Grid>
    </section>
  );
}

const Grid = styled.div<{ $columns: number }>`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 70%;
  gap: ${spacing.md};
  margin-top: ${spacing.md};
  overflow-x: auto;

  ${breakpoints.md} {
    grid-auto-columns: auto;
    grid-template-columns: repeat(${({ $columns }) => $columns}, 1fr);
    overflow: visible;
  }
`;

const Column = styled.article<{ $current: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding: ${spacing.md};
  border: 1px solid ${({ $current }) => ($current ? colors.primary : colors.border)};
  border-radius: ${radius.md};
  font-size: ${fontSize.sm};

  & > a {
    ${focusRing};
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }

  & > dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: ${spacing.xxs} ${spacing.sm};
    color: ${colors.textMuted};
  }
`;
