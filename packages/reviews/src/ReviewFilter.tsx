import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";

export type ReviewSort = "newest" | "helpful" | "rating";

type ReviewFilterProps = {
  stars: number | null;
  sort: ReviewSort;
  onStarsChange: (stars: number | null) => void;
  onSortChange: (sort: ReviewSort) => void;
};

const starOptions = [null, 5, 4, 3, 2, 1];

export function ReviewFilter({ stars, sort, onStarsChange, onSortChange }: ReviewFilterProps) {
  return (
    <Bar>
      <div role="group" aria-label="Filter by rating">
        {starOptions.map((option) => (
          <StarButton
            key={option ?? "all"}
            type="button"
            aria-pressed={stars === option}
            $active={stars === option}
            onClick={() => onStarsChange(option)}
          >
            {option ? `${option} ★` : "All"}
          </StarButton>
        ))}
      </div>
      <label>
        Sort by{" "}
        <select value={sort} onChange={(event) => onSortChange(event.target.value as ReviewSort)}>
          <option value="newest">Newest</option>
          <option value="helpful">Most helpful</option>
          <option value="rating">Highest rating</option>
        </select>
      </label>
    </Bar>
  );
}

const Bar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const StarButton = styled.button<{ $active: boolean }>`
  margin-right: ${spacing.xs};
  padding: ${spacing.xs} ${spacing.sm};
  font-weight: ${({ $active }) => ($active ? fontWeight.bold : fontWeight.regular)};
  text-decoration: ${({ $active }) => ($active ? "underline" : "none")};
  text-underline-offset: 4px;
`;
