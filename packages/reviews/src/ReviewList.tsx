import { useRef, useState } from "react";
import { css, styled } from "@yak/react";
import { focusRing, spacing } from "@example/theme";
import { Button } from "@example/ui";
import type { Review } from "./reviewData";
import { ReviewCard } from "./ReviewCard";

const pageSize = 4;

export function ReviewList({ reviews }: { reviews: Review[] }) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const listRef = useRef<HTMLOListElement>(null);
  const hasMore = reviews.length > visibleCount;

  const showMore = () => {
    setVisibleCount((count) => count + pageSize);
    listRef.current?.focus();
  };

  if (reviews.length === 0) {
    return <p>No reviews match this filter.</p>;
  }

  return (
    <>
      <List ref={listRef} tabIndex={-1} $faded={hasMore}>
        {reviews.slice(0, visibleCount).map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </List>
      {hasMore && (
        <Button variant="secondary" onClick={showMore}>
          Show more reviews ({reviews.length - visibleCount})
        </Button>
      )}
    </>
  );
}

const List = styled.ol<{ $faded: boolean }>`
  ${focusRing};
  display: grid;
  gap: ${spacing.md};
  margin-bottom: ${({ $faded }) => ($faded ? spacing.lg : "0")};

  ${({ $faded }) =>
    $faded &&
    css`
      & > li:last-child {
        mask-image: linear-gradient(to bottom, black 60%, transparent);
      }
    `}
`;
