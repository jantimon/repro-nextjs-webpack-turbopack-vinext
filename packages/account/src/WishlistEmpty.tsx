import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { PopularCategories } from "@example/product";
import { EmptyState } from "@example/ui";

export function WishlistEmpty() {
  return (
    <Wrapper>
      <EmptyState illustration="tent" title="Your wishlist is empty">
        Tap the heart on any product to save it here. Group saved gear into trip lists and keep an
        eye on price drops.
      </EmptyState>
      <PopularCategories title="Find something to save" />
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  justify-items: center;
  gap: ${spacing.xl};
  padding-block: ${spacing.xl};
`;
