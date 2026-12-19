import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, focusRing, spacing } from "@example/theme";

type ScrollAreaProps = { children: ReactNode; label?: string };

export function ScrollArea({ children, label }: ScrollAreaProps) {
  return (
    <Viewport
      tabIndex={label ? 0 : undefined}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      {children}
    </Viewport>
  );
}

// The edge shadows sit in the background and stay at the edges while the content scrolls.
const Viewport = styled.div`
  ${focusRing};
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  padding-bottom: ${spacing.xs};
  background:
    linear-gradient(to right, ${colors.background} 30%, transparent) left / 40px 100% no-repeat
      local,
    linear-gradient(to left, ${colors.background} 30%, transparent) right / 40px 100% no-repeat
      local,
    radial-gradient(farthest-side at 0 50%, ${colors.overlay}, transparent) left / 12px 100%
      no-repeat scroll,
    radial-gradient(farthest-side at 100% 50%, ${colors.overlay}, transparent) right / 12px 100%
      no-repeat scroll;

  &::-webkit-scrollbar {
    display: none;
  }
`;
