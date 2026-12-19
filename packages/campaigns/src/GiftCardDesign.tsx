import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, radius, shadow, spacing } from "@example/theme";
import type { CardDesign, GiftCardMotif } from "./campaignContent";

const motifPaths: Record<GiftCardMotif, string> = {
  mountain: "m3 20 6-11 4 6 3-4 5 9H3Z",
  tent: "M3 20 12 4l9 16H3Zm9-16v16m-3 0 3-6 3 6",
  compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm4-13-2.5 5.5L8 16l2.5-5.5L16 8Z",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
};

const toneColors: Record<CardDesign["tone"], { background: string; text: string }> = {
  forest: { background: colors.primary, text: colors.textInverse },
  dusk: { background: colors.accent, text: colors.textInverse },
  snow: { background: colors.surfaceRaised, text: colors.text },
  ember: { background: colors.sale, text: colors.textInverse },
};

type GiftCardDesignProps = { design: CardDesign; amount?: number };

export function GiftCardDesign({ design, amount }: GiftCardDesignProps) {
  return (
    <Face $tone={design.tone} role="img" aria-label={`Gift card, design ${design.name}`}>
      <svg viewBox="0 0 24 24" width={56} height={56} aria-hidden>
        <path d={motifPaths[design.motif]} />
      </svg>
      <Amount>{amount ? formatPrice(amount) : design.occasion}</Amount>
    </Face>
  );
}

const Face = styled.div<{ $tone: CardDesign["tone"] }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  aspect-ratio: 1.6;
  padding: ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${({ $tone }) => toneColors[$tone].background};
  color: ${({ $tone }) => toneColors[$tone].text};
  box-shadow: ${shadow.md};

  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    opacity: 0.8;
  }

  &::after {
    content: "Cairnline Outdoor";
    position: absolute;
    top: ${spacing.lg};
    right: ${spacing.lg};
    font-size: ${fontSize.xs};
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
`;

const Amount = styled.p`
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
`;
