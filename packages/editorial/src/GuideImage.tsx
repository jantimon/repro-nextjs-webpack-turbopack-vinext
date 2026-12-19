import { styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { colors, fontSize, radius, spacing } from "@example/theme";

type Ratio = "wide" | "square";

type GuideImageProps = { caption: string; category: CategoryId; ratio?: Ratio };

const aspectRatios: Record<Ratio, string> = { wide: "16 / 9", square: "4 / 3" };

export function GuideImage({ caption, category, ratio = "wide" }: GuideImageProps) {
  return (
    <figure>
      <Placeholder
        role="img"
        aria-label={caption}
        $tint={`var(--category-${category})`}
        $ratio={aspectRatios[ratio]}
      />
      <Caption>{caption}</Caption>
    </figure>
  );
}

const Placeholder = styled.div<{ $tint: string; $ratio: string }>`
  width: 100%;
  aspect-ratio: ${({ $ratio }) => $ratio};
  border-radius: ${radius.md};
  background: ${({ $tint }) => $tint};
`;

const Caption = styled.figcaption`
  margin-top: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  font-style: italic;
`;
