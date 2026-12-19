import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, spacing } from "@example/theme";
import { Badge } from "@example/ui";

type PriceDropBadgeProps = { savedPrice: number; price: number };

export function PriceDropBadge({ savedPrice, price }: PriceDropBadgeProps) {
  const difference = price - savedPrice;
  if (difference === 0) {
    return null;
  }
  const dropped = difference < 0;

  return (
    <Wrapper $dropped={dropped}>
      <Badge tone={dropped ? "sale" : "neutral"}>
        {dropped ? "−" : "+"}
        {formatPrice(Math.abs(difference))}
      </Badge>
      <span>since you saved it</span>
    </Wrapper>
  );
}

const Wrapper = styled.p<{ $dropped: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  margin: 0;
  color: ${({ $dropped }) => ($dropped ? colors.sale : colors.textMuted)};
  font-size: ${fontSize.xs};
`;
