import Link from "next/link";
import { styled } from "@yak/react";
import { discountPercent, formatPrice, products } from "@example/data";
import { DealBadge } from "@example/product";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

const BIG_DISCOUNT = 20;

type HomeSaleStripProps = {
  endsAt: string;
};

export function HomeSaleStrip({ endsAt }: HomeSaleStripProps) {
  const saleProducts = products
    .flatMap((product) =>
      product.previousPrice === undefined
        ? []
        : [{ product, discount: discountPercent(product.price, product.previousPrice) }],
    )
    .sort((first, second) => second.discount - first.discount);

  if (saleProducts.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="sale-strip-title">
      <h2 id="sale-strip-title">Winter sale</h2>
      <DealBadge endsAt={endsAt} />
      <Strip>
        {saleProducts.map(({ product, discount }) => (
          <li key={product.slug}>
            <Link href={`/product/${product.slug}`}>
              <Item $big={discount >= BIG_DISCOUNT}>
                <strong>−{discount}%</strong>
                <span>{product.name}</span>
                <span>
                  {formatPrice(product.price)}{" "}
                  <s>{formatPrice(product.previousPrice ?? product.price)}</s>
                </span>
              </Item>
            </Link>
          </li>
        ))}
      </Strip>
    </section>
  );
}

const Strip = styled.ul`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 70%;
  gap: ${spacing.md};
  margin-top: ${spacing.md};
  overflow-x: auto;
  scroll-snap-type: x mandatory;

  li {
    scroll-snap-align: start;
  }

  ${breakpoints.md} {
    grid-auto-columns: 30%;
  }

  ${breakpoints.lg} {
    grid-auto-flow: row;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    overflow: visible;
  }
`;

const Item = styled.div<{ $big: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  height: 100%;
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${({ $big }) => ($big ? colors.dangerSubtle : colors.surface)};
  border: 1px solid ${colors.border};
  font-size: ${fontSize.sm};

  strong {
    color: ${({ $big }) => ($big ? colors.sale : colors.text)};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  s {
    color: ${colors.textMuted};
  }
`;
