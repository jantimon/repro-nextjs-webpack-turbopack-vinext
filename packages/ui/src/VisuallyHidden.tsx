import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { visuallyHidden } from "@example/theme";

type VisuallyHiddenProps = { children: ReactNode };

export function VisuallyHidden({ children }: VisuallyHiddenProps) {
  return <Hidden>{children}</Hidden>;
}

const Hidden = styled.span`
  ${visuallyHidden};
`;
