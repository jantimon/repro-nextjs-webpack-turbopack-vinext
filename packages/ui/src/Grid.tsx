import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";

type Columns = 2 | 3 | 4;
type Gap = keyof typeof spacing;

/** One column on phones, two from `md`, and `$columns` from `lg` up. */
export const Grid = styled.div<{ $columns?: Columns; $gap?: Gap }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ $gap = "lg" }) => spacing[$gap]};
  margin: 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(${({ $columns = 3 }) => $columns}, minmax(0, 1fr));
  }
`;
