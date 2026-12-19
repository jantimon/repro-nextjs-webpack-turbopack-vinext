import { styled } from "@yak/react";
import { formatWeight } from "@example/data";
import { colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";

type ProductMetaProps = { brand: string; weightGrams: number };

export function ProductMeta({ brand, weightGrams }: ProductMetaProps) {
  return (
    <Line>
      <Brand>{brand}</Brand>
      <span aria-label={`Weight ${formatWeight(weightGrams)}`}>{formatWeight(weightGrams)}</span>
    </Line>
  );
}

const Line = styled.p`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Brand = styled.span`
  ${truncate};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;
