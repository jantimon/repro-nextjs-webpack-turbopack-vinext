import Link from "next/link";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, radius, spacing } from "@example/theme";

export function Logo() {
  return (
    <Mark href="/" aria-label="Cairnline Outdoor, home">
      <Peak viewBox="0 0 32 24" width={32} height={24} aria-hidden>
        <path d="M1 23 11 6l5 8 4-6 11 15Z" />
        <path d="m9.2 9 1.8-3 2.2 3.6-1.6 1.4Z" />
      </Peak>
      Cairnline
    </Mark>
  );
}

const Mark = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  border-radius: ${radius.sm};
  color: ${colors.primary};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
  letter-spacing: -0.02em;
  white-space: nowrap;
`;

const Peak = styled.svg`
  flex-shrink: 0;
  fill: currentColor;

  path + path {
    fill: ${colors.surface};
  }
`;
