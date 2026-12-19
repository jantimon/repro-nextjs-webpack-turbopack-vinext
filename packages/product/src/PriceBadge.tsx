import { styled } from "@yak/react";
import { discountPercent } from "@example/data";
import { colors, radius } from "@example/theme";
import { Badge } from "@example/ui";

const BIG_DISCOUNT = 30;

type PriceBadgeProps = { price: number; previousPrice?: number };

export function PriceBadge({ price, previousPrice }: PriceBadgeProps) {
  if (previousPrice === undefined || previousPrice <= price) {
    return null;
  }

  const percent = discountPercent(price, previousPrice);
  return (
    <Wrapper $big={percent >= BIG_DISCOUNT} aria-label={`${percent} percent off`}>
      <Badge tone="sale">−{percent} %</Badge>
    </Wrapper>
  );
}

const Wrapper = styled.span<{ $big: boolean }>`
  display: inline-flex;
  border-radius: ${radius.pill};
  box-shadow: ${({ $big }) => ($big ? `0 0 0 2px ${colors.dangerSubtle}` : "none")};
`;
