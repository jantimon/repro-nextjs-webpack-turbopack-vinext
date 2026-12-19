import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, lineClamp2, spacing } from "@example/theme";
import { Illustration } from "./Illustration";

type EmptyStateProps = {
  illustration: "tent" | "bag" | "compass";
  title: string;
  children?: ReactNode;
  action?: ReactNode;
};

export function EmptyState({ illustration, title, children, action }: EmptyStateProps) {
  return (
    <Wrapper $withAction={Boolean(action)}>
      <Illustration name={illustration} />
      <Content>
        <h2>{title}</h2>
        {children && <div>{children}</div>}
      </Content>
      {action}
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $withAction: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.lg};
  padding: ${spacing.xxl} ${spacing.lg};
  text-align: center;

  ${({ $withAction }) =>
    $withAction &&
    css`
      padding-bottom: ${spacing.xxxl};
    `}

  ${breakpoints.md} {
    gap: ${spacing.xl};
    padding-block: ${spacing.xxxl};
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  max-width: 420px;

  & > h2 {
    ${lineClamp2};
    margin: 0;
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    & > h2 {
      font-size: ${fontSize.xxl};
    }
  }
`;
