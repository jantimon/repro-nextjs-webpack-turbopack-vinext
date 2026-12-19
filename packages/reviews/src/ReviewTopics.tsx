import { styled } from "@yak/react";
import { breakpoints, spacing, visuallyHidden } from "@example/theme";
import { Chip, ScrollArea } from "@example/ui";
import { type Review, getReviewsFor } from "./reviewData";

const topics = [
  { id: "weight", label: "Weight", pattern: /\b(light|weight|grams|heavy)\b/i },
  { id: "weather", label: "Rain and wind", pattern: /\b(rain|wind|dry|wet|waterproof)\b/i },
  { id: "fit", label: "Size and fit", pattern: /\b(size|fit|tight|roomy|small|large)\b/i },
  { id: "setup", label: "Setup", pattern: /\b(pitch|set up|setup|minutes)\b/i },
  { id: "durability", label: "Durability", pattern: /\b(broke|bent|held|years|survived|torn)\b/i },
];

export function reviewMatchesTopic(review: Review, topicId: string | null): boolean {
  const topic = topics.find((item) => item.id === topicId);
  return !topic || topic.pattern.test(`${review.title} ${review.text}`);
}

type ReviewTopicsProps = {
  productSlug: string;
  selected: string | null;
  onSelect: (topicId: string | null) => void;
};

export function ReviewTopics({ productSlug, selected, onSelect }: ReviewTopicsProps) {
  const reviews = getReviewsFor(productSlug);
  const counted = topics
    .map((topic) => ({
      ...topic,
      count: reviews.filter((review) => reviewMatchesTopic(review, topic.id)).length,
    }))
    .filter((topic) => topic.count > 0);

  if (counted.length === 0) {
    return null;
  }

  return (
    <Topics aria-labelledby="review-topics">
      <h2 id="review-topics">Often mentioned</h2>
      <ScrollArea label="Review topics">
        <ul>
          {counted.map((topic) => (
            <li key={topic.id}>
              <Chip
                selected={selected === topic.id}
                onClick={() => onSelect(selected === topic.id ? null : topic.id)}
              >
                {topic.label} ({topic.count})
              </Chip>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </Topics>
  );
}

const Topics = styled.section`
  margin-block: ${spacing.lg};

  & > h2 {
    ${visuallyHidden};
  }

  & ul {
    display: flex;
    gap: ${spacing.sm};
    padding-block: ${spacing.xs};
  }

  ${breakpoints.md} {
    & ul {
      flex-wrap: wrap;
    }
  }
`;
