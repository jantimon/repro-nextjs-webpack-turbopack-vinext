import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";

const CLUB_DISCOUNT = 0.05;

type ClubPriceProps = { price: number };

export function ClubPrice({ price }: ClubPriceProps) {
  const clubPrice = Math.round(price * (1 - CLUB_DISCOUNT));
  return (
    <Line>
      <strong>{formatPrice(clubPrice)}</strong> with Cairnline Club
    </Line>
  );
}

const Line = styled.p`
  display: flex;
  align-items: baseline;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > strong {
    color: ${colors.primary};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }
`;
