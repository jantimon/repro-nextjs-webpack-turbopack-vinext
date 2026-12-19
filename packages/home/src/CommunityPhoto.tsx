import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  focusRing,
  fontSize,
  lineClamp2,
  motion,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import type { CustomerPhoto } from "./homeContent";
import { LazyCommunityPhotoDialog } from "./LazyCommunityPhotoDialog";

const aspectRatios: Record<CustomerPhoto["orientation"], string> = {
  portrait: "3 / 4",
  landscape: "4 / 3",
  square: "1",
};

export function CommunityPhoto({ photo }: { photo: CustomerPhoto }) {
  const [open, setOpen] = useState(false);

  return (
    <Figure>
      <Frame
        type="button"
        aria-label={`${photo.place}, photo by ${photo.author}. Show trip and gear`}
        $ratio={aspectRatios[photo.orientation]}
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" width={40} height={40} aria-hidden>
          <path d="m3 20 6-11 4 6 3-4 5 9H3Z" />
        </svg>
      </Frame>
      {open && <LazyCommunityPhotoDialog photo={photo} onClose={() => setOpen(false)} />}
      <figcaption>
        <strong>{photo.place}</strong> · {photo.caption} <em>{photo.author}</em>
      </figcaption>
    </Figure>
  );
}

const Figure = styled.figure`
  position: relative;
  overflow: hidden;
  border-radius: ${radius.md};

  figcaption {
    ${lineClamp2};
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: ${spacing.sm};
    font-size: ${fontSize.xs};
    backdrop-filter: blur(6px) brightness(1.4);
    opacity: 0;
    transform: translateY(100%);
    transition:
      opacity ${motion.normal},
      transform ${motion.normal};
  }

  ${breakpoints.hover} {
    &:hover figcaption {
      opacity: 1;
      transform: translateY(0);
    }
  }

  &:focus-within figcaption {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Frame = styled.button<{ $ratio: string }>`
  ${resetButton};
  ${focusRing};
  display: grid;
  width: 100%;
  place-items: center;
  aspect-ratio: ${({ $ratio }) => $ratio};
  border: 1px solid currentColor;
  border-radius: inherit;
  opacity: 0.35;

  svg {
    fill: currentColor;
  }
`;
