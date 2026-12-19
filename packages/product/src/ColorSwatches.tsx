import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";

type ColorSwatchesProps = { colors: string[]; max?: number };

const swatchColors: Record<string, string> = {
  Moss: colors.success,
  Olive: colors.success,
  Sage: colors.successSubtle,
  Rust: colors.accent,
  Ember: colors.accent,
  Coral: colors.accentSubtle,
  Sun: colors.rating,
  Lime: colors.warningSubtle,
  Navy: colors.primaryHover,
  Teal: colors.primary,
  Blue: colors.focus,
  Sky: colors.primarySubtle,
  Black: colors.text,
  Ink: colors.text,
  Charcoal: colors.textMuted,
  Grey: colors.borderStrong,
  Slate: colors.borderStrong,
  Silver: colors.border,
  Titanium: colors.border,
};

export function ColorSwatches({ colors: colorNames, max = 4 }: ColorSwatchesProps) {
  const shown = colorNames.slice(0, max);
  const hidden = colorNames.length - shown.length;

  return (
    <List aria-label={`Available in ${colorNames.join(", ")}`}>
      {shown.map((name) => (
        <Swatch key={name} title={name} $color={swatchColors[name] ?? colors.surfaceRaised} />
      ))}
      {hidden > 0 && <li>+{hidden}</li>}
    </List>
  );
}

const List = styled.ul`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Swatch = styled.li<{ $color: string }>`
  width: 14px;
  height: 14px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${({ $color }) => $color};
`;
