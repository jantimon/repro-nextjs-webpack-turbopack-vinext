import { useState } from "react";
import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { breakpoints, focusRing, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { LazyReviewPhotoLightbox } from "./LazyReviewPhotoLightbox";
import { getReviewsFor } from "./reviewData";

type ReviewPhotosProps = {
  count: number;
  author: string;
  reviewId?: string;
};

export function ReviewPhotos({ count, author, reviewId }: ReviewPhotosProps) {
  const { query } = useRouter();
  const productSlug = typeof query.slug === "string" ? query.slug : null;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = Array.from({ length: count }, (_, index) => index + 1);

  function open(photoIndex: number) {
    if (!productSlug) {
      return;
    }
    const reviews = getReviewsFor(productSlug);
    const position = reviews.findIndex((review) => review.id === reviewId);
    const offset = reviews
      .slice(0, Math.max(position, 0))
      .reduce((sum, review) => sum + review.photos, 0);
    setOpenIndex(offset + photoIndex);
  }

  return (
    <>
      <Row aria-label={`Photos by ${author}`}>
        {photos.map((number, index) => (
          <li key={number}>
            <Photo
              type="button"
              aria-label={`Customer photo ${number} of ${count}`}
              aria-haspopup="dialog"
              $single={count === 1}
              onClick={() => open(index)}
            >
              <Icon name="mountain" size={24} />
            </Photo>
          </li>
        ))}
      </Row>
      {productSlug && openIndex !== null && (
        <LazyReviewPhotoLightbox
          productSlug={productSlug}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

const Row = styled.ul`
  display: flex;
  gap: ${spacing.xs};
  margin-top: ${spacing.md};
  overflow-x: auto;

  ${breakpoints.md} {
    gap: ${spacing.sm};
  }
`;

const Photo = styled.button<{ $single: boolean }>`
  ${focusRing};
  display: grid;
  place-items: center;
  width: ${({ $single }) => ($single ? "120px" : "64px")};
  aspect-ratio: 1;
  border: 1px dashed currentColor;
  border-radius: ${radius.sm};
  background: none;
  cursor: zoom-in;

  ${breakpoints.md} {
    width: ${({ $single }) => ($single ? "160px" : "80px")};
  }
`;
