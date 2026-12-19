import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, spacing, truncate } from "@example/theme";
import { Select, Switch } from "@example/ui";
import type { ReviewSort } from "./ReviewFilter";

type ReviewSortBarProps = {
  count: number;
  sort: ReviewSort;
  onSortChange: (sort: ReviewSort) => void;
  photosOnly: boolean;
  onPhotosOnlyChange: (photosOnly: boolean) => void;
};

const sortOptions: { value: ReviewSort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "helpful", label: "Most helpful" },
  { value: "rating", label: "Highest rating" },
];

export function ReviewSortBar({
  count,
  sort,
  onSortChange,
  photosOnly,
  onPhotosOnlyChange,
}: ReviewSortBarProps) {
  return (
    <Bar>
      <Count aria-live="polite">{pluralize(count, "review", "reviews")}</Count>
      <Switch label="With photos only" checked={photosOnly} onChange={onPhotosOnlyChange} />
      <Select
        label="Sort by"
        value={sort}
        options={sortOptions}
        onChange={(value) => onSortChange(value as ReviewSort)}
      />
    </Bar>
  );
}

const Bar = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};

  & > :last-child {
    grid-column: 1 / -1;
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr auto 220px;

    & > :last-child {
      grid-column: auto;
    }
  }
`;

const Count = styled.p`
  ${truncate};
`;
