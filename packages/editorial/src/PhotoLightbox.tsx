import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, fontSize, motion, radius, spacing, zIndex } from "@example/theme";
import { Icon, IconButton, VisuallyHidden } from "@example/ui";
import type { StoryPhoto } from "./editorialContent";

type PhotoLightboxProps = {
  onClose: () => void;
  photos: StoryPhoto[];
  startIndex: number;
};

export default function PhotoLightbox({ onClose, photos, startIndex }: PhotoLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const photo = photos[index];
  const count = photos.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        setIndex((current) => (current - 1 + count) % count);
      } else if (event.key === "ArrowRight") {
        setIndex((current) => (current + 1) % count);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [count, onClose]);

  if (!photo) {
    return null;
  }

  return (
    <Overlay role="dialog" aria-modal="true" aria-label="Photo viewer">
      <IconButton icon={<Icon name="close" />} label="Close photos" onClick={onClose} />
      <Stage>
        <IconButton
          icon={<Icon name="chevronLeft" />}
          label="Previous photo"
          disabled={count < 2}
          onClick={() => setIndex((index - 1 + count) % count)}
        />
        <Photo
          key={photo.id}
          role="img"
          aria-label={photo.caption}
          $tint={`var(--category-${photo.category})`}
        />
        <IconButton
          icon={<Icon name="chevronRight" />}
          label="Next photo"
          disabled={count < 2}
          onClick={() => setIndex((index + 1) % count)}
        />
      </Stage>
      <Caption aria-live="polite">
        <VisuallyHidden>
          Photo {index + 1} of {count}:
        </VisuallyHidden>
        {photo.caption}
        <span aria-hidden="true">
          {index + 1} / {count}
        </span>
      </Caption>
    </Overlay>
  );
}

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.98);
  }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.dialog};
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  padding: ${spacing.md};
  background: ${colors.overlay};
  color: ${colors.textInverse};
  animation: ${fadeIn} ${motion.normal};

  & button {
    color: ${colors.textInverse};
  }

  & > button:first-child {
    justify-self: end;
  }

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Stage = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.sm};

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;

const Photo = styled.div<{ $tint: string }>`
  width: 100%;
  max-height: 100%;
  aspect-ratio: 3 / 2;
  border-radius: ${radius.md};
  background: ${({ $tint }) => $tint};
  animation: ${fadeIn} ${motion.slow};

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Caption = styled.p`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  padding-top: ${spacing.md};
  font-size: ${fontSize.sm};

  & > span {
    font-variant-numeric: tabular-nums;
  }

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;
