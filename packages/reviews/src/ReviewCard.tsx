import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineClamp2,
  lineHeight,
  resetButton,
  spacing,
} from "@example/theme";
import { Card } from "@example/ui";
import { LazyReportReviewDialog } from "./LazyReportReviewDialog";
import type { Review } from "./reviewData";
import { ReviewAuthor } from "./ReviewAuthor";
import { ReviewHelpfulButton } from "./ReviewHelpfulButton";
import { ReviewPhotos } from "./ReviewPhotos";

export function ReviewCard({ review }: { review: Review }) {
  const [reportOpen, setReportOpen] = useState(false);
  return (
    <Card>
      <Stars aria-label={`Rated ${review.rating} of 5`}>
        {"★".repeat(review.rating)}
        <span aria-hidden="true">{"★".repeat(5 - review.rating)}</span>
      </Stars>
      <Title>{review.title}</Title>
      <p>{review.text}</p>
      {review.photos > 0 && (
        <ReviewPhotos count={review.photos} author={review.author} reviewId={review.id} />
      )}
      <Footer>
        <ReviewAuthor name={review.author} date={review.date} verified={review.verified} />
        {!review.recommends && <span>Would not recommend</span>}
        <ReviewHelpfulButton count={review.helpful} />
        <button type="button" aria-haspopup="dialog" onClick={() => setReportOpen(true)}>
          Report
        </button>
      </Footer>
      {reportOpen && (
        <LazyReportReviewDialog reviewTitle={review.title} onClose={() => setReportOpen(false)} />
      )}
    </Card>
  );
}

const Stars = styled.p`
  color: ${colors.rating};
  font-size: ${fontSize.sm};
  letter-spacing: 1px;

  & span {
    color: ${colors.border};
  }
`;

const Title = styled.h3`
  ${lineClamp2};
  margin-block: ${spacing.xs};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};
`;

const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin-top: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > button {
    ${resetButton};
    ${focusRing};
    align-self: flex-start;
    text-decoration: underline;
  }

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    & > button {
      align-self: auto;
    }
  }
`;
