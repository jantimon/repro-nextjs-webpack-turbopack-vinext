import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import type { Review } from "./reviewData";
import { RatingHistogram } from "./RatingHistogram";

type ReviewSummaryProps = {
  reviews: Review[];
  selectedStars: number | null;
  onSelectStars: (stars: number) => void;
};

export function ReviewSummary({ reviews, selectedStars, onSelectStars }: ReviewSummaryProps) {
  if (reviews.length === 0) {
    return <Recommend $rate={0}>No reviews yet. Be the first to share your experience.</Recommend>;
  }

  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const recommendRate = Math.round(
    (reviews.filter((review) => review.recommends).length / reviews.length) * 100,
  );
  const counts = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((review) => review.rating === stars).length,
  }));

  return (
    <div>
      <Average>
        <strong>{average.toFixed(1)}</strong>
        <span>out of 5 · {pluralize(reviews.length, "review", "reviews")}</span>
      </Average>
      <RatingHistogram
        counts={counts}
        total={reviews.length}
        selectedStars={selectedStars}
        onSelect={onSelectStars}
      />
      <Recommend $rate={recommendRate}>
        {recommendRate}% of customers recommend this product
      </Recommend>
    </div>
  );
}

const Average = styled.p`
  display: flex;
  align-items: baseline;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & strong {
    color: ${colors.text};
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    & strong {
      font-size: ${fontSize.display};
    }
  }
`;

const Recommend = styled.p<{ $rate: number }>`
  margin-top: ${spacing.lg};
  color: ${({ $rate }) => ($rate >= 80 ? colors.success : colors.textMuted)};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
`;
