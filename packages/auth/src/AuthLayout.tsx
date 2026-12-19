import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { breakpoints, layout, spacing } from "@example/theme";
import { Card } from "@example/ui";

type AuthLayoutProps = { aside: ReactNode; children: ReactNode };

export function AuthLayout({ aside, children }: AuthLayoutProps) {
  return (
    <Grid>
      <Card>
        <FormColumn>{children}</FormColumn>
      </Card>
      <aside>{aside}</aside>
    </Grid>
  );
}

const Grid = styled.div`
  display: grid;
  gap: ${spacing.xl};
  max-width: ${layout.maxWidth};
  margin-inline: auto;
  padding: ${spacing.lg};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    align-items: start;
    gap: ${spacing.xxl};
  }

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 480px) minmax(0, 1fr);
    padding-block: ${spacing.xxl};
  }
`;

const FormColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding: ${spacing.sm};

  ${breakpoints.md} {
    padding: ${spacing.lg};
  }
`;
