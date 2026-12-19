import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";

type WeightLabelProps = { grams: number };

function formatGrams(grams: number): string {
  return grams >= 1000 ? `${(grams / 1000).toFixed(1)} kg` : `${grams} g`;
}

export function WeightLabel({ grams }: WeightLabelProps) {
  return (
    <Label>
      <svg viewBox="0 0 24 24" width={14} height={14} aria-hidden="true">
        <path d="M6 8h12l2 12H4L6 8Zm6-4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
      </svg>
      <span aria-label={`Weight ${formatGrams(grams)}`}>{formatGrams(grams)}</span>
    </Label>
  );
}

const Label = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xxs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-variant-numeric: tabular-nums;

  & > svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
  }
`;
