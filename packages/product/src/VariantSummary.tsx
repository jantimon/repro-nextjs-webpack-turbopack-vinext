import { styled } from "@yak/react";
import { colors, fontSize } from "@example/theme";

type VariantSummaryProps = { color: string; size?: string };

export function VariantSummary({ color, size }: VariantSummaryProps) {
  const parts = size ? [color, size] : [color];
  return (
    <Line aria-label={size ? `Colour ${color}, size ${size}` : `Colour ${color}`}>
      {parts.join(" · ")}
    </Line>
  );
}

const Line = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  white-space: nowrap;
`;
