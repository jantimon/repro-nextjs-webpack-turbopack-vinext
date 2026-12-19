import { styled } from "@yak/react";
import { breakpoints, layout, spacing } from "@example/theme";
import { CartLineList } from "./CartLineList";
import { CartTrustNotes } from "./CartTrustNotes";
import { OrderSummary } from "./OrderSummary";

export function CartLayout() {
  return (
    <Layout>
      <CartLineList />
      <Aside aria-label="Order summary">
        <OrderSummary />
        <CartTrustNotes />
      </Aside>
    </Layout>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};
  align-items: start;

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: ${spacing.xxl};
  }
`;

const Aside = styled.aside`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  ${breakpoints.lg} {
    position: sticky;
    top: calc(${layout.headerHeight} + ${spacing.lg});
  }
`;
