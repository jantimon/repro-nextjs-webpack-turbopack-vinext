import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { Rating } from "@example/product";
import { breakpoints, colors, fontSize, lineClamp2, spacing, zIndex } from "@example/theme";
import { Icon, IconButton } from "@example/ui";
import { getReviewsFor } from "./reviewData";
import { ReviewAuthor } from "./ReviewAuthor";

type ReviewPhotoLightboxProps = { onClose: () => void; productSlug: string; startIndex?: number };

export default function ReviewPhotoLightbox({
  onClose,
  productSlug,
  startIndex = 0,
}: ReviewPhotoLightboxProps) {
  const photos = getReviewsFor(productSlug).flatMap((review) =>
    Array.from({ length: review.photos }, (_, photoIndex) => ({ review, photoIndex })),
  );
  const [index, setIndex] = useState(Math.min(startIndex, Math.max(photos.length - 1, 0)));
  const current = photos[index];
  const count = photos.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        setIndex((value) => (value + 1) % Math.max(count, 1));
      } else if (event.key === "ArrowLeft") {
        setIndex((value) => (value - 1 + count) % Math.max(count, 1));
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [count, onClose]);

  return (
    <Overlay role="dialog" aria-modal="true" aria-label="Customer photos">
      <IconButton icon={<Icon name="close" />} label="Close" onClick={onClose} />
      {current ? (
        <>
          <Photo key={index}>
            <Icon
              name="mountain"
              size={96}
              label={`Photo ${current.photoIndex + 1} by ${current.review.author}`}
            />
          </Photo>
          <Caption>
            <p>
              {index + 1} of {count}
            </p>
            <IconButton
              icon={<Icon name="chevronLeft" />}
              label="Previous photo"
              disabled={count < 2}
              onClick={() => setIndex((index - 1 + count) % count)}
            />
            <IconButton
              icon={<Icon name="chevronRight" />}
              label="Next photo"
              disabled={count < 2}
              onClick={() => setIndex((index + 1) % count)}
            />
            <Rating value={current.review.rating} />
            <blockquote>
              <strong>{current.review.title}</strong> {current.review.text}
            </blockquote>
            <ReviewAuthor
              name={current.review.author}
              date={current.review.date}
              verified={current.review.verified}
            />
          </Caption>
        </>
      ) : (
        <p>No customer photos yet.</p>
      )}
    </Overlay>
  );
}

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.dialog};
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  background: ${colors.text};
  color: ${colors.textInverse};

  & > button:first-child {
    position: absolute;
    top: ${spacing.md};
    right: ${spacing.md};
  }

  ${breakpoints.lg} {
    grid-template-rows: none;
    grid-template-columns: minmax(0, 1fr) 360px;
  }
`;

const Photo = styled.div`
  display: grid;
  place-items: center;
  animation: ${fadeIn} 200ms ease-out;

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Caption = styled.div`
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  padding: ${spacing.lg};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  & > blockquote,
  & > div {
    grid-column: 1 / -1;
  }

  & > blockquote {
    ${lineClamp2};
  }

  ${breakpoints.lg} {
    align-content: center;

    & > blockquote {
      -webkit-line-clamp: 6;
    }
  }
`;
