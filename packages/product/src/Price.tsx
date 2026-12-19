import { styled } from "@yak/react";
import { discountPercent, formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";

type PriceProps = {
  price: number;
  previousPrice?: number;
  size?: "sm" | "lg";
};

export function Price({ price, previousPrice, size = "sm" }: PriceProps) {
  const onSale = previousPrice !== undefined && previousPrice > price;
  return (
    <Wrapper>
      <Current $onSale={onSale} $large={size === "lg"}>
        {formatPrice(price)}
      </Current>
      {onSale && (
        <>
          <Previous>
            <s>{formatPrice(previousPrice)}</s>
          </Previous>
          <Saving>−{discountPercent(price, previousPrice)}%</Saving>
        </>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: ${spacing.xs} ${spacing.sm};
`;

const Current = styled.strong<{ $onSale: boolean; $large: boolean }>`
  color: ${({ $onSale }) => ($onSale ? colors.sale : colors.text)};
  font-size: ${({ $large }) => ($large ? fontSize.xxl : fontSize.lg)};
  font-weight: ${fontWeight.bold};
  font-variant-numeric: tabular-nums;
`;

const Previous = styled.span`
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Saving = styled.span`
  color: ${colors.sale};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
`;
