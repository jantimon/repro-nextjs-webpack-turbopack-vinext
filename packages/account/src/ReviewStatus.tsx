import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Badge } from "@example/ui";
import type { ReviewState } from "./myReviewsData";

type ReviewStatusProps = { state: ReviewState };

const labels: Record<ReviewState, { badge: string; hint: string }> = {
  published: { badge: "Published", hint: "Visible on the product page" },
  inReview: { badge: "In review", hint: "Usually checked within two working days" },
  declined: { badge: "Not published", hint: "Did not meet our review guidelines" },
};

const tones = { published: "success", inReview: "warning", declined: "neutral" } as const;

export function ReviewStatus({ state }: ReviewStatusProps) {
  return (
    <Wrapper $state={state}>
      <Badge tone={tones[state]}>{labels[state].badge}</Badge>
      <span>{labels[state].hint}</span>
    </Wrapper>
  );
}

const Wrapper = styled.p<{ $state: ReviewState }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  margin: 0;
  color: ${({ $state }) => ($state === "declined" ? colors.danger : colors.textMuted)};
  font-size: ${fontSize.xs};
`;
