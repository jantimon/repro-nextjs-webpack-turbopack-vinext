import { styled } from "@yak/react";
import { PopularCategories } from "@example/product";
import { spacing } from "@example/theme";
import { EmptyState } from "@example/ui";

const benefits = [
  "Follow every parcel from our warehouse to your door",
  "Download invoices for your records",
  "Start a return in two clicks within 30 days",
];

export function OrdersEmpty() {
  return (
    <Wrapper>
      <EmptyState illustration="compass" title="No orders yet">
        <p>Once you order something, this is where you can:</p>
        <ul>
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </EmptyState>
      <PopularCategories title="Start with our most popular categories" />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
  padding-block: ${spacing.lg};

  ul {
    margin: ${spacing.sm} 0 0;
    padding-left: ${spacing.lg};
    text-align: left;
  }
`;
