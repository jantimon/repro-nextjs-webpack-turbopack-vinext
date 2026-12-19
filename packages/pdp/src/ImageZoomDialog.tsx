import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { ProductImage } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  motion,
  spacing,
  truncate,
  zIndex,
} from "@example/theme";
import { Icon, IconButton } from "@example/ui";
import { GalleryThumbnails } from "./GalleryThumbnails";
import { ZoomControls } from "./ZoomControls";

type ImageZoomDialogProps = {
  onClose: () => void;
  product: Product;
  views: string[];
  startIndex?: number;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export default function ImageZoomDialog({
  onClose,
  product,
  views,
  startIndex = 0,
}: ImageZoomDialogProps) {
  const [selectedIndex, setSelectedIndex] = useState(startIndex);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const view = views[selectedIndex] ?? views[0];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((index) => (index + 1) % views.length);
        setZoom(MIN_ZOOM);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((index) => (index - 1 + views.length) % views.length);
        setZoom(MIN_ZOOM);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, views.length]);

  function select(index: number) {
    setSelectedIndex(index);
    setZoom(MIN_ZOOM);
  }

  return (
    <Overlay role="dialog" aria-modal="true" aria-label={`${product.name} images`}>
      <Top>
        <h2>
          {product.name}
          <span>
            {view} · {selectedIndex + 1} of {views.length}
          </span>
        </h2>
        <IconButton icon={<Icon name="close" />} label="Close" onClick={onClose} />
      </Top>
      <Stage $zoom={zoom} onDoubleClick={() => setZoom(zoom > MIN_ZOOM ? MIN_ZOOM : MAX_ZOOM)}>
        <ProductImage category={product.category} name={`${product.name}, ${view} view`} />
      </Stage>
      <Footer>
        <ZoomControls zoom={zoom} min={MIN_ZOOM} max={MAX_ZOOM} onChange={setZoom} />
        <GalleryThumbnails
          product={product}
          views={views}
          selectedIndex={selectedIndex}
          onSelect={select}
        />
      </Footer>
    </Overlay>
  );
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.dialog};
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  background: ${colors.background};
  color: ${colors.text};
`;

const Top = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.sm} ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  & h2 {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & h2 > span {
    ${truncate};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.regular};
  }
`;

const Stage = styled.div<{ $zoom: number }>`
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: ${spacing.lg};
  cursor: ${({ $zoom }) => ($zoom > 1 ? "zoom-out" : "zoom-in")};

  & > [role="img"] {
    width: min(100%, 720px);
    transform: scale(${({ $zoom }) => $zoom});
    transition: transform ${motion.slow};
  }

  ${breakpoints.reducedMotion} {
    & > [role="img"] {
      transition: none;
    }
  }
`;

const Footer = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg} calc(${spacing.md} + env(safe-area-inset-bottom));
  border-top: 1px solid ${colors.border};

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
  }
`;
