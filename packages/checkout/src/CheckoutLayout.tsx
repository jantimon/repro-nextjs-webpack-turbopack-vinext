import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, layout, spacing } from "@example/theme";
import { checkoutSteps } from "./checkoutData";
import { CheckoutSteps } from "./CheckoutSteps";
import { CheckoutSummary } from "./CheckoutSummary";

type CheckoutLayoutProps = {
  step: "address" | "delivery" | "payment" | "review";
  children: ReactNode;
};

export function CheckoutLayout({ step, children }: CheckoutLayoutProps) {
  const title = checkoutSteps.find((item) => item.id === step)?.title ?? "Checkout";

  return (
    <Wrapper>
      <CheckoutSteps current={step} />
      <main>
        <h1>{title}</h1>
        {children}
      </main>
      <Aside aria-label="Your order">
        <CheckoutSummary />
      </Aside>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "steps"
    "main"
    "summary";
  gap: ${spacing.xl};
  margin-block: ${spacing.xl} ${spacing.xxxl};

  & > nav {
    grid-area: steps;
  }

  & > main {
    grid-area: main;
    display: flex;
    flex-direction: column;
    gap: ${spacing.xl};
  }

  & h1 {
    margin: 0;
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-areas:
      "steps"
      "summary"
      "main";
  }

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr) 360px;
    grid-template-areas:
      "steps steps"
      "main summary";
    column-gap: ${spacing.xxl};

    & h1 {
      font-size: ${fontSize.xxl};
    }
  }
`;

const Aside = styled.aside`
  grid-area: summary;
  align-self: start;

  ${breakpoints.lg} {
    position: sticky;
    top: calc(${layout.headerHeight} + ${spacing.lg});
  }
`;
