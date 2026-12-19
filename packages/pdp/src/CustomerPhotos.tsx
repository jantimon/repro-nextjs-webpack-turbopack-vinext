import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, focusRing, radius, resetButton, spacing } from "@example/theme";
import { Icon, ScrollArea } from "@example/ui";
import { LazyReviewPhotoLightbox } from "@example/reviews";
import { getCustomerPhotoCount } from "./productExtras";

type CustomerPhotosProps = { productSlug: string };

export function CustomerPhotos({ productSlug }: CustomerPhotosProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const count = getCustomerPhotoCount(productSlug);
  if (count === 0) {
    return null;
  }
  const photos = Array.from({ length: count }, (_, index) => index);

  return (
    <section aria-label="Customer photos">
      <h2>Customer photos ({count})</h2>
      <ScrollArea label="Customer photos">
        <Row>
          {photos.map((index) => (
            <li key={index}>
              <button
                type="button"
                aria-label={`Open customer photo ${index + 1} of ${count}`}
                onClick={() => setOpenIndex(index)}
              >
                <Icon name="mountain" size={28} />
              </button>
            </li>
          ))}
        </Row>
      </ScrollArea>
      {openIndex !== null && (
        <LazyReviewPhotoLightbox
          productSlug={productSlug}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

const Row = styled.ul`
  display: flex;
  gap: ${spacing.sm};

  & button {
    ${resetButton};
    ${focusRing};
    display: grid;
    place-items: center;
    width: 88px;
    aspect-ratio: 1;
    border: 1px solid currentColor;
    border-radius: ${radius.md};
    cursor: zoom-in;
  }

  ${breakpoints.md} {
    gap: ${spacing.md};

    & button {
      width: 112px;
    }
  }
`;
