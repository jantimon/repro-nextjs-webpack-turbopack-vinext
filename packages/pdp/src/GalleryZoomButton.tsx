import { useState } from "react";
import { css, styled } from "@yak/react";
import type { Product } from "@example/data";
import { colors, focusRing, motion, radius, resetButton, shadow, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { LazyImageZoomDialog } from "./LazyImageZoomDialog";

type GalleryZoomButtonProps = {
  zoomed: boolean;
  onToggle: () => void;
  product: Product;
  views: string[];
  selectedIndex: number;
};

export function GalleryZoomButton({
  zoomed,
  onToggle,
  product,
  views,
  selectedIndex,
}: GalleryZoomButtonProps) {
  const [fullScreen, setFullScreen] = useState(false);

  return (
    <>
      <ZoomButton
        type="button"
        aria-pressed={zoomed}
        aria-haspopup={zoomed ? undefined : "dialog"}
        aria-label={zoomed ? "Zoom out" : "Show images full screen"}
        $active={zoomed}
        onClick={(event) => {
          event.stopPropagation();
          if (zoomed) {
            onToggle();
          } else {
            setFullScreen(true);
          }
        }}
      >
        <Icon name={zoomed ? "minus" : "search"} size={18} />
      </ZoomButton>
      {fullScreen && (
        <LazyImageZoomDialog
          product={product}
          views={views}
          startIndex={selectedIndex}
          onClose={() => setFullScreen(false)}
        />
      )}
    </>
  );
}

const ZoomButton = styled.button<{ $active: boolean }>`
  ${resetButton};
  ${focusRing};
  position: absolute;
  right: ${spacing.md};
  bottom: ${spacing.md};
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  box-shadow: ${shadow.sm};
  transition: background-color ${motion.fast};

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $active }) =>
    $active &&
    css`
      background: ${colors.text};
      color: ${colors.textInverse};

      &:hover {
        background: ${colors.text};
      }
    `}
`;
