import { styled } from "@yak/react";
import { fontSize, radius, spacing } from "@example/theme";

// Fabric colours are product data, not theme colours.
const swatches: Record<string, string> = {
  Moss: "#5b6b3a",
  Olive: "#6b6a3a",
  Sage: "#9aab8f",
  Sand: "#d8c7a3",
  Stone: "#a39e93",
  Oat: "#e2d6bf",
  Brown: "#6e4a32",
  Rust: "#a4502c",
  Ember: "#c8492b",
  Orange: "#e07a2e",
  Coral: "#e8836f",
  Sun: "#e8b830",
  Lime: "#b5c935",
  Teal: "#2f7a78",
  Sky: "#8ec3e0",
  Blue: "#2f62b0",
  Navy: "#22304f",
  Slate: "#5d6873",
  Grey: "#8d9196",
  Smoke: "#b4b6b8",
  Silver: "#c9ccd0",
  Titanium: "#a7a9ac",
  Charcoal: "#3b3d40",
  Ink: "#1f2430",
  Black: "#16181a",
};

type ColorNameProps = { color: string };

export function ColorName({ color }: ColorNameProps) {
  const swatch = swatches[color];
  return (
    <Name $swatch={swatch ?? "transparent"} $outlined={!swatch}>
      {color}
    </Name>
  );
}

const Name = styled.span<{ $swatch: string; $outlined: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  font-size: ${fontSize.sm};

  &::before {
    content: "";
    width: 12px;
    height: 12px;
    border-radius: ${radius.pill};
    background: ${({ $swatch }) => $swatch};
    box-shadow: inset 0 0 0 1px
      ${({ $outlined }) => ($outlined ? "currentColor" : "rgb(0 0 0 / 0.15)")};
  }
`;
