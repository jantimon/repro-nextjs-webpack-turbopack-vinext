import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { pagePadding, spacing } from "@example/theme";

export const MAIN_CONTENT_ID = "content";

export function Main({ children }: { children: ReactNode }) {
  return (
    <Wrapper id={MAIN_CONTENT_ID} tabIndex={-1}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.main`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxl};
  padding-top: ${spacing.xl};
  min-height: 60vh;

  &:focus {
    outline: none;
  }
`;
