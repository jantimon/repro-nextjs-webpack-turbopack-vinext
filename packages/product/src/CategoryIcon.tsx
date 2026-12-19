import { styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { colors } from "@example/theme";

const paths: Record<CategoryId, string> = {
  tents: "M3 20 12 4l9 16H3Zm9-16v16m-3 0 3-6 3 6",
  backpacks: "M8 7a4 4 0 0 1 8 0M6 7h12v13H6V7Zm3 6h6v4H9v-4",
  clothing: "M8 4 4 7l2 4 2-1v10h8V10l2 1 2-4-4-3a4 4 0 0 1-8 0",
  footwear: "M4 8v9h16v-2l-6-2-2-5H8v2H4Zm0 9v2h16v-2",
  cooking: "M5 11h14v3a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5v-3Zm14 1h2M9 8c0-2 2-2 2-4m2 4c0-2 2-2 2-4",
  sleeping: "M3 16c0-4 4-7 9-7s9 3 9 7v3H3v-3Zm4-7V6a2 2 0 0 1 4 0",
  climbing: "M9 3a4 4 0 0 0-4 4v6a4 4 0 0 0 8 0V9m2 4V7a4 4 0 0 0-4-4m6 8v8",
  water: "M10 3h4v3l2 3v11H8V9l2-3V3Zm-2 9h8",
};

export function CategoryIcon({ category }: { category: CategoryId }) {
  return (
    <Svg viewBox="0 0 24 24" width={28} height={28} aria-hidden="true">
      <path d={paths[category]} />
    </Svg>
  );
}

const Svg = styled.svg`
  fill: none;
  stroke: ${colors.primary};
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
`;
