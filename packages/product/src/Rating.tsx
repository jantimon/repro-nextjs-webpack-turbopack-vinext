import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";

type RatingProps = {
  value: number;
  count?: number;
};

export function Rating({ value, count }: RatingProps) {
  const percent = Math.round((value / 5) * 100);
  return (
    <Row>
      <Stars aria-label={`${value.toFixed(1)} of 5 stars`} $percent={percent}>
        ★★★★★
      </Stars>
      {count !== undefined && <Count>({count})</Count>}
    </Row>
  );
}

const Row = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
`;

// The filled part of the stars is a gradient clipped to the text.
const Stars = styled.span<{ $percent: number }>`
  font-size: ${fontSize.sm};
  letter-spacing: 1px;
  background: linear-gradient(
    90deg,
    ${colors.rating} ${({ $percent }) => `${$percent}%`},
    ${colors.border} ${({ $percent }) => `${$percent}%`}
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
`;

const Count = styled.span`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
