import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { ProductImage } from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  resetButton,
  shadow,
  spacing,
} from "@example/theme";
import { GalleryThumbnails } from "./GalleryThumbnails";
import { GalleryZoomButton } from "./GalleryZoomButton";
import { LazyThreeSixtyViewer } from "./LazyThreeSixtyViewer";

const views = ["Front", "Side", "Back", "Detail", "Packed"];

export function Gallery({ product }: { product: Product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const view = views[selectedIndex];

  function select(index: number) {
    setSelectedIndex(index);
    setZoomed(false);
    setSpinning(false);
  }

  return (
    <Figure aria-label={`${product.name} images`}>
      {spinning ? (
        <LazyThreeSixtyViewer product={product} onClose={() => setSpinning(false)} />
      ) : (
        <Stage $zoomed={zoomed} onDoubleClick={() => setZoomed(!zoomed)}>
          <ProductImage category={product.category} name={`${product.name}, ${view} view`} />
          <SpinButton type="button" aria-label="Show 360° view" onClick={() => setSpinning(true)}>
            360°
          </SpinButton>
          <GalleryZoomButton
            zoomed={zoomed}
            onToggle={() => setZoomed(!zoomed)}
            product={product}
            views={views}
            selectedIndex={selectedIndex}
          />
        </Stage>
      )}
      <GalleryThumbnails
        product={product}
        views={views}
        selectedIndex={selectedIndex}
        onSelect={select}
      />
    </Figure>
  );
}

const Figure = styled.figure`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;

  ${breakpoints.lg} {
    flex-direction: row-reverse;
    align-items: flex-start;
  }
`;

const Stage = styled.div<{ $zoomed: boolean }>`
  position: relative;
  flex: 1;
  overflow: hidden;
  border-radius: ${radius.md};
  cursor: ${({ $zoomed }) => ($zoomed ? "zoom-out" : "zoom-in")};

  & > [role="img"] {
    transform: scale(${({ $zoomed }) => ($zoomed ? 1.8 : 1)});
    transition: transform ${motion.slow};
  }

  ${breakpoints.reducedMotion} {
    & > [role="img"] {
      transition: none;
    }
  }
`;

const SpinButton = styled.button`
  ${resetButton};
  ${focusRing};
  position: absolute;
  bottom: ${spacing.md};
  left: ${spacing.md};
  padding: ${spacing.xs} ${spacing.md};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  box-shadow: ${shadow.sm};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
`;
