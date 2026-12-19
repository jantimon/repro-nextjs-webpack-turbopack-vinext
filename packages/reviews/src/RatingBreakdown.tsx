import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { type Review, getReviewsFor } from "./reviewData";

type Scale = {
  id: string;
  label: string;
  low: string;
  high: string;
  position: number;
  note: string;
};

const SMALL_WORDS = /\b(tight|small|squeeze|narrow|short)\b/i;
const LARGE_WORDS = /\b(roomy|large|big|loose|long)\b/i;

function average(values: number[]): number {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

function scoreScale(id: string, label: string, score: number): Scale {
  return {
    id,
    label,
    low: "Poor",
    high: "Excellent",
    position: score / 5,
    note: `${score.toFixed(1)} of 5`,
  };
}

function buildScales(reviews: Review[]): Scale[] {
  const quality = average(reviews.map((review) => review.rating));
  const comfort = average(
    reviews.filter((review) => review.verified).map((review) => review.rating),
  );
  const small = reviews.filter((review) => SMALL_WORDS.test(review.text)).length;
  const large = reviews.filter((review) => LARGE_WORDS.test(review.text)).length;
  const fit = 0.5 + (large - small) / (2 * Math.max(reviews.length, 1));

  const fitNote =
    Math.abs(fit - 0.5) < 0.1 ? "True to size" : fit < 0.5 ? "Slightly small" : "Slightly large";

  return [
    {
      id: "fit",
      label: "Fit",
      low: "Runs small",
      high: "Runs large",
      position: fit,
      note: fitNote,
    },
    scoreScale("comfort", "Comfort", comfort),
    scoreScale("quality", "Quality", quality),
  ];
}

export function RatingBreakdown({ productSlug }: { productSlug: string }) {
  const reviews = getReviewsFor(productSlug);
  if (reviews.length === 0) {
    return null;
  }

  return (
    <dl aria-label="Rating breakdown">
      {buildScales(reviews).map((scale) => (
        <Row key={scale.id}>
          <dt>{scale.label}</dt>
          <dd>
            <Track
              role="meter"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(scale.position * 100)}
              aria-valuetext={scale.note}
              $position={scale.position}
              $centered={scale.id === "fit"}
            />
            <span>{scale.low}</span>
            <strong>{scale.note}</strong>
            <span>{scale.high}</span>
          </dd>
        </Row>
      ))}
    </dl>
  );
}

const Row = styled.div`
  padding-block: ${spacing.md};
  border-bottom: 1px solid ${colors.border};
  font-size: ${fontSize.sm};

  & > dt {
    margin-bottom: ${spacing.xs};
    font-weight: ${fontWeight.bold};
  }

  & > dd {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: ${spacing.xs};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  & > dd > span:last-child {
    text-align: right;
  }

  & strong {
    color: ${colors.text};
  }
`;

const Track = styled.div<{ $position: number; $centered: boolean }>`
  position: relative;
  grid-column: 1 / -1;
  height: 6px;
  border-radius: ${radius.pill};
  background: ${({ $centered }) =>
    $centered
      ? `linear-gradient(to right, ${colors.border}, ${colors.successSubtle} 50%, ${colors.border})`
      : colors.border};

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    left: ${({ $position }) => `${Math.min(Math.max($position, 0), 1) * 100}%`};
    width: 14px;
    height: 14px;
    border: 2px solid ${colors.surface};
    border-radius: ${radius.pill};
    background: ${colors.primary};
    transform: translate(-50%, -50%);
  }
`;
