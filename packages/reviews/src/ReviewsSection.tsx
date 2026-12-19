import { useMemo, useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, pagePadding, spacing } from "@example/theme";
import { getReviewsFor } from "./reviewData";
import { ReviewFilter, type ReviewSort } from "./ReviewFilter";
import { ReviewList } from "./ReviewList";
import { ReviewSummary } from "./ReviewSummary";
import { WriteReviewButton } from "./WriteReviewButton";

type ReviewsSectionProps = { productSlug: string };

export function ReviewsSection({ productSlug }: ReviewsSectionProps) {
  const [stars, setStars] = useState<number | null>(null);
  const [sort, setSort] = useState<ReviewSort>("newest");
  const reviews = getReviewsFor(productSlug);

  const visibleReviews = useMemo(() => {
    const filtered = stars ? reviews.filter((review) => review.rating === stars) : reviews;
    return [...filtered].sort((first, second) => {
      switch (sort) {
        case "helpful":
          return second.helpful - first.helpful;
        case "rating":
          return second.rating - first.rating;
        case "newest":
          return second.date.localeCompare(first.date);
      }
    });
  }, [reviews, stars, sort]);

  return (
    <Section id="reviews" aria-labelledby="reviews-title">
      <Title id="reviews-title">Customer reviews</Title>
      <Layout>
        <aside>
          <ReviewSummary
            reviews={reviews}
            selectedStars={stars}
            onSelectStars={(value) => setStars(value === stars ? null : value)}
          />
          <WriteReviewButton productSlug={productSlug} />
        </aside>
        <div>
          <ReviewFilter stars={stars} sort={sort} onStarsChange={setStars} onSortChange={setSort} />
          <ReviewList key={`${stars}-${sort}`} reviews={visibleReviews} />
        </div>
      </Layout>
    </Section>
  );
}

const Section = styled.section`
  ${pagePadding};
  padding-block: ${spacing.xxl};
`;

const Title = styled.h2`
  margin-bottom: ${spacing.xl};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
`;

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${breakpoints.lg} {
    grid-template-columns: 320px 1fr;
    gap: ${spacing.xxl};
  }
`;
