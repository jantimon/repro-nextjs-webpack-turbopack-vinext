import { styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";
import { ProgressBar } from "@example/ui";

type RatingBarProps = {
  stars: number;
  count: number;
  total: number;
  selected: boolean;
  onSelect: () => void;
};

export function RatingBar({ stars, count, total, selected, onSelect }: RatingBarProps) {
  const percent = total > 0 ? Math.round((count / total) * 100) : 0;
  const label = `${stars} ${stars === 1 ? "star" : "stars"}`;

  return (
    <Row
      type="button"
      onClick={onSelect}
      disabled={count === 0}
      aria-pressed={selected}
      $selected={selected}
    >
      <span>{label}</span>
      <ProgressBar
        value={percent / 100}
        label={`${percent}% of reviews have ${label}`}
        tone="rating"
      />
      <Count>{count}</Count>
    </Row>
  );
}

const Row = styled.button<{ $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  display: grid;
  grid-template-columns: 56px 1fr 32px;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  padding: ${spacing.xxs} ${spacing.xs};
  border-radius: ${radius.sm};
  background: ${({ $selected }) => ($selected ? colors.primarySubtle : "transparent")};
  font-size: ${fontSize.sm};

  &:disabled {
    cursor: default;
    opacity: 0.5;
  }
`;

const Count = styled.span`
  color: ${colors.textMuted};
  text-align: right;
  font-variant-numeric: tabular-nums;
`;
