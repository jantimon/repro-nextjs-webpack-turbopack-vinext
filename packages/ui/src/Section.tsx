import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, spacing, truncate } from "@example/theme";
import { Heading } from "./Heading";
import { TextLink } from "./TextLink";

type SectionProps = {
  title: string;
  action?: { label: string; href: string };
  children: ReactNode;
  id?: string;
};

export function Section({ title, action, children, id }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <Wrapper id={id} aria-labelledby={headingId}>
      <Header $withAction={Boolean(action)}>
        <Heading level={2} size="md" id={headingId}>
          {title}
        </Heading>
        {action && (
          <TextLink href={action.href} withArrow>
            {action.label}
          </TextLink>
        )}
      </Header>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-block: ${spacing.xl};

  ${breakpoints.md} {
    gap: ${spacing.lg};
    margin-block: ${spacing.xxl};
  }
`;

const Header = styled.div<{ $withAction: boolean }>`
  display: flex;
  align-items: baseline;
  gap: ${spacing.md};

  & > :first-child {
    ${truncate};
  }

  ${({ $withAction }) =>
    $withAction &&
    css`
      justify-content: space-between;

      & > a {
        flex-shrink: 0;
      }
    `}
`;
