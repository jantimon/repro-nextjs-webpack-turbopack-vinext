import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { breakpoints, layout, spacing } from "@example/theme";
import { AccountNav } from "./AccountNav";

type AccountLayoutProps = {
  current: "overview" | "orders" | "addresses" | "reviews" | "settings";
  children: ReactNode;
};

export function AccountLayout({ current, children }: AccountLayoutProps) {
  return (
    <Wrapper>
      <Sidebar>
        <AccountNav current={current} />
      </Sidebar>
      <div>{children}</div>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.xl};
  width: 100%;
  max-width: ${layout.maxWidth};
  margin-inline: auto;
  padding: ${spacing.lg};

  & > div {
    display: flex;
    flex-direction: column;
    gap: ${spacing.xl};
    min-width: 0;
  }

  ${breakpoints.md} {
    grid-template-columns: 220px minmax(0, 1fr);
    gap: ${spacing.xxl};
    padding-block: ${spacing.xl};
  }

  ${breakpoints.lg} {
    grid-template-columns: 260px minmax(0, 1fr);
  }
`;

const Sidebar = styled.aside`
  align-self: start;
  padding-bottom: ${spacing.md};
  overflow-x: auto;

  ${breakpoints.md} {
    position: sticky;
    top: ${spacing.xl};
    padding-bottom: 0;
    overflow-x: visible;
  }
`;
