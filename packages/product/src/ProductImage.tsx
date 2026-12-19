import { styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { breakpoints, colors, motion, radius } from "@example/theme";
import { Card, Icon } from "@example/ui";

// The app has no photos: each product shows a tinted tile with a mountain mark.
export function ProductImage({ category, name }: { category: CategoryId; name: string }) {
  return (
    <Frame role="img" aria-label={name} $tint={`var(--category-${category})`}>
      <Mark>
        <Icon name="mountain" size={56} />
      </Mark>
    </Frame>
  );
}

const Frame = styled.div<{ $tint: string }>`
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: ${radius.sm};
  background: ${({ $tint }) => $tint};
  color: ${colors.textMuted};
`;

const Mark = styled.span`
  transition: transform ${motion.slow};

  ${breakpoints.hover} {
    ${Card}:hover & {
      transform: scale(1.08);
    }
  }
`;
