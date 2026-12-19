import { styled } from "@yak/react";
import { breakpoints, colors, motion, shadow, spacing, surface } from "@example/theme";

// Other components style themselves on card hover with `${Card}:hover &`.
export const Card = styled.article<{ $interactive?: boolean }>`
  ${surface};
  position: relative;
  display: flex;
  flex-direction: column;
  padding: ${spacing.md};
  transition: box-shadow ${motion.normal};

  ${breakpoints.hover} {
    &:hover {
      box-shadow: ${({ $interactive }) => ($interactive ? shadow.md : shadow.sm)};
    }
  }

  ${breakpoints.md} {
    padding: ${spacing.lg};
  }

  &:focus-within {
    border-color: ${colors.borderStrong};
  }
`;
