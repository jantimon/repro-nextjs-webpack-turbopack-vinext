import Link from "next/link";
import { useState } from "react";
import { styled } from "@yak/react";
import { getProduct } from "@example/data";
import {
  DealBadge,
  Price,
  PriceBadge,
  ProductImage,
  QuickAddButton,
  StockCount,
} from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { ProgressBar } from "@example/ui";
import { dealOfTheDay } from "./campaignContent";

const ALMOST_GONE = 0.8;

export function DealOfTheDay() {
  const product = getProduct(dealOfTheDay.productSlug);
  const [color, setColor] = useState(product?.colors[0] ?? "");

  if (!product) {
    return null;
  }

  const { allocated, sold, dealPrice, endsAt, pitch } = dealOfTheDay;
  const remaining = Math.max(0, allocated - sold);
  const soldShare = sold / allocated;
  const almostGone = soldShare >= ALMOST_GONE;
  const previousPrice = product.previousPrice ?? product.price;

  return (
    <Deal aria-labelledby="deal-of-the-day-title">
      <Media>
        <ProductImage category={product.category} name={product.name} />
      </Media>
      <Body>
        <DealBadge endsAt={endsAt} />
        <p>Deal of the day · {product.brand}</p>
        <h2 id="deal-of-the-day-title">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h2>
        <p>{pitch}</p>
        <Price price={dealPrice} previousPrice={previousPrice} size="lg" />
        <PriceBadge price={dealPrice} previousPrice={previousPrice} />
        <Stock $almostGone={almostGone}>
          <ProgressBar
            value={soldShare}
            label={`${sold} of ${allocated} sold`}
            tone={almostGone ? "rating" : "primary"}
          />
          <span>
            {remaining === 0
              ? "All deal units are gone"
              : almostGone
                ? `Almost gone: ${remaining} left at this price`
                : `${sold} of ${allocated} sold`}
          </span>
          <StockCount stock={product.stock} />
        </Stock>
        {product.colors.length > 1 && (
          <fieldset>
            <legend>Colour</legend>
            {product.colors.map((option) => (
              <label key={option}>
                <input
                  type="radio"
                  name="deal-colour"
                  value={option}
                  checked={color === option}
                  onChange={() => setColor(option)}
                />
                {option}
              </label>
            ))}
          </fieldset>
        )}
        <QuickAddButton productSlug={product.slug} color={color} />
      </Body>
    </Deal>
  );
}

const Deal = styled.section`
  ${surface};
  display: grid;
  overflow: hidden;

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  }
`;

const Media = styled.div`
  padding: ${spacing.lg};
  background: ${colors.surfaceRaised};
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding: ${spacing.lg};

  & > p:first-of-type {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    text-transform: uppercase;
  }

  h2 {
    font-size: ${fontSize.xl};
    line-height: ${lineHeight.tight};
  }

  h2 a {
    ${focusRing};
    color: inherit;
    text-decoration: none;
  }

  fieldset {
    display: flex;
    gap: ${spacing.md};
    margin: 0;
    padding: 0;
    border: 0;
    font-size: ${fontSize.sm};
  }

  legend {
    margin-bottom: ${spacing.xs};
    font-weight: ${fontWeight.bold};
  }

  label {
    display: inline-flex;
    align-items: center;
    gap: ${spacing.xs};
    padding: ${spacing.xs} ${spacing.md};
    border: 1px solid ${colors.border};
    border-radius: ${radius.pill};
    cursor: pointer;
  }

  ${breakpoints.md} {
    gap: ${spacing.md};
    padding: ${spacing.xxl};

    h2 {
      font-size: ${fontSize.xxl};
    }
  }
`;

const Stock = styled.div<{ $almostGone: boolean }>`
  display: grid;
  gap: ${spacing.xs};
  margin-block: ${spacing.sm};
  color: ${({ $almostGone }) => ($almostGone ? colors.sale : colors.textMuted)};
  font-size: ${fontSize.sm};
  font-weight: ${({ $almostGone }) => ($almostGone ? fontWeight.bold : fontWeight.regular)};
`;
