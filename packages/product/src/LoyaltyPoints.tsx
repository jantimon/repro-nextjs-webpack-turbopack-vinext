import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, truncate } from "@example/theme";

const POINTS_PER_EURO = 1;

type LoyaltyPointsProps = { amount: number };

export function LoyaltyPoints({ amount }: LoyaltyPointsProps) {
  const points = Math.floor(amount / 100) * POINTS_PER_EURO;
  if (points === 0) {
    return null;
  }

  return (
    <Line>
      <Star aria-hidden="true">★</Star>
      <span>
        Earn <strong>{points.toLocaleString("en-GB")}</strong> club points
      </span>
    </Line>
  );
}

const Line = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > span {
    ${truncate};
  }

  & strong {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }
`;

const Star = styled.span`
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: ${radius.pill};
  background: ${colors.rating};
  color: ${colors.textInverse};
  font-size: ${fontSize.xs};
`;
