import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { RatingBar } from "./RatingBar";

type RatingHistogramProps = {
  counts: { stars: number; count: number }[];
  total: number;
  selectedStars: number | null;
  onSelect: (stars: number) => void;
  dense?: boolean;
};

export function RatingHistogram({
  counts,
  total,
  selectedStars,
  onSelect,
  dense = false,
}: RatingHistogramProps) {
  return (
    <List aria-label="Ratings by stars" $dense={dense}>
      {counts.map(({ stars, count }) => (
        <li key={stars}>
          <RatingBar
            stars={stars}
            count={count}
            total={total}
            selected={selectedStars === stars}
            onSelect={() => onSelect(stars)}
          />
        </li>
      ))}
    </List>
  );
}

const List = styled.ul<{ $dense: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $dense }) => ($dense ? spacing.xxs : spacing.xs)};
`;
