import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Skeleton } from "@example/ui";

type ListingSkeletonProps = { count?: number };

export function ListingSkeleton({ count = 8 }: ListingSkeletonProps) {
  return (
    <Grid aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <Skeleton height="180px" radius="md" />
          <Skeleton height="14px" width="40%" />
          <Skeleton height="18px" width="85%" />
          <Skeleton height="20px" width="30%" />
        </li>
      ))}
    </Grid>
  );
}

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.md};

  & li {
    display: grid;
    gap: ${spacing.sm};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.lg};
  }

  ${breakpoints.xl} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;
