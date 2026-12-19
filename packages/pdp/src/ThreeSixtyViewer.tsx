import { type PointerEvent, useEffect, useRef, useState } from "react";
import { keyframes, styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";
import { Icon, IconButton, Spinner } from "@example/ui";

type ThreeSixtyViewerProps = { onClose: () => void; product: Product };

const FRAMES = 36;
const PIXELS_PER_FRAME = 8;

export default function ThreeSixtyViewer({ onClose, product }: ThreeSixtyViewerProps) {
  const [ready, setReady] = useState(false);
  const [frame, setFrame] = useState(0);
  const [dragged, setDragged] = useState(false);
  const dragStart = useRef<{ x: number; frame: number } | null>(null);
  const angle = Math.round((frame / FRAMES) * 360);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  function turn(next: number) {
    setFrame(((next % FRAMES) + FRAMES) % FRAMES);
    setDragged(true);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragStart.current) {
      return;
    }
    const offset = Math.round((event.clientX - dragStart.current.x) / PIXELS_PER_FRAME);
    turn(dragStart.current.frame + offset);
  }

  return (
    <Viewer
      role="slider"
      tabIndex={0}
      aria-label={`${product.name}, 360° view`}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={angle}
      aria-valuetext={`${angle}°`}
      $angle={angle}
      onPointerDown={(event) => {
        if (event.target instanceof Element && event.target.closest("button")) {
          return;
        }
        dragStart.current = { x: event.clientX, frame };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={onPointerMove}
      onPointerUp={() => (dragStart.current = null)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          turn(frame + 1);
        } else if (event.key === "ArrowLeft") {
          turn(frame - 1);
        }
      }}
    >
      {ready ? (
        <Icon name="mountain" size={96} label={`${product.name} at ${angle}°`} />
      ) : (
        <Spinner size={32} label="Loading 360° view" />
      )}
      {ready && !dragged && <Hint aria-hidden="true">Drag to turn</Hint>}
      <IconButton icon={<Icon name="close" />} label="Back to photos" onClick={onClose} />
    </Viewer>
  );
}

const nudge = keyframes`
  0%, 100% {
    transform: translateX(-12px);
  }
  50% {
    transform: translateX(12px);
  }
`;

const Viewer = styled.div<{ $angle: number }>`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};
  color: ${colors.textMuted};
  cursor: grab;
  touch-action: pan-y;

  & > svg {
    transform: rotateY(${({ $angle }) => `${$angle}deg`});
  }

  & > button {
    position: absolute;
    top: ${spacing.md};
    right: ${spacing.md};
  }

  &:active {
    cursor: grabbing;
  }
`;

const Hint = styled.p`
  position: absolute;
  bottom: ${spacing.lg};
  padding: ${spacing.xs} ${spacing.md};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  animation: ${nudge} 1.6s ease-in-out infinite;

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
