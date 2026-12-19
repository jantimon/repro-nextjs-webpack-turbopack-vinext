import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Notice } from "@example/ui";
import { pointsPerReview, productsToReview } from "./myReviewsData";

export function ReviewPointsNote() {
  const open = productsToReview.length;
  const possiblePoints = open * pointsPerReview;

  return (
    <Wrapper>
      <Notice tone="success" title={`${pointsPerReview} club points per review`}>
        Tell other customers how your gear did on the trail. Each published review earns you{" "}
        {pointsPerReview} points
        {open > 0 && `, so you can still collect ${possiblePoints} points with the products below`}.
      </Notice>
      <small>Reviews with photos are shown first on the product page.</small>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  gap: ${spacing.xs};
  margin-bottom: ${spacing.xl};

  small {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;
