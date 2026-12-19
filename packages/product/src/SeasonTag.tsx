import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

type Tone = { background: string; text: string };

const seasonTones: Record<string, Tone> = {
  summer: { background: colors.warningSubtle, text: colors.warning },
  "3 seasons": { background: colors.successSubtle, text: colors.success },
  "all year": { background: colors.primarySubtle, text: colors.primary },
  winter: { background: colors.primarySubtle, text: colors.primary },
};

const neutral: Tone = { background: colors.surfaceRaised, text: colors.textMuted };

type SeasonTagProps = { season: string };

export function SeasonTag({ season }: SeasonTagProps) {
  const tone = seasonTones[season.toLowerCase()] ?? neutral;
  return <Tag $tone={tone}>{season}</Tag>;
}

const Tag = styled.span<{ $tone: Tone }>`
  display: inline-block;
  padding: ${spacing.xxs} ${spacing.sm};
  border-radius: ${radius.sm};
  background: ${({ $tone }) => $tone.background};
  color: ${({ $tone }) => $tone.text};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  text-transform: capitalize;
`;
