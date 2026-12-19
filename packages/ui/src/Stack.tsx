import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";

type Gap = keyof typeof spacing;

/** Vertical stack on phones; set `$rowFrom="md"` to lay it out as a row from that width up. */
export const Stack = styled.div<{
  $gap?: Gap;
  $rowFrom?: "md" | "lg";
  $align?: "start" | "center";
}>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap = "md" }) => spacing[$gap]};
  align-items: ${({ $align = "start" }) => ($align === "center" ? "center" : "stretch")};

  ${breakpoints.md} {
    flex-direction: ${({ $rowFrom }) => ($rowFrom === "md" ? "row" : "column")};
  }

  ${breakpoints.lg} {
    flex-direction: ${({ $rowFrom }) => ($rowFrom ? "row" : "column")};
  }
`;
