import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

type Tone = "neutral" | "accent" | "success" | "warning" | "sale";

const toneColors: Record<Tone, { background: string; text: string }> = {
  neutral: { background: colors.surfaceRaised, text: colors.textMuted },
  accent: { background: colors.accentSubtle, text: colors.accent },
  success: { background: colors.successSubtle, text: colors.success },
  warning: { background: colors.warningSubtle, text: colors.warning },
  sale: { background: colors.sale, text: colors.textInverse },
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <Pill $tone={tone}>{children}</Pill>;
}

const Pill = styled.span<{ $tone: Tone }>`
  display: inline-block;
  padding: ${spacing.xxs} ${spacing.sm};
  border-radius: ${radius.pill};
  background: ${({ $tone }) => toneColors[$tone].background};
  color: ${({ $tone }) => toneColors[$tone].text};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.02em;
  text-transform: uppercase;
`;
