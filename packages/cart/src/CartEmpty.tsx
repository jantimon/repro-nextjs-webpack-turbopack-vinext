import { useEffect, useState } from "react";
import Link from "next/link";
import { css, styled } from "@yak/react";
import { PopularCategories } from "@example/product";
import { spacing } from "@example/theme";
import { EmptyState } from "@example/ui";
import { readSavedForLater } from "./savedForLaterStorage";

export function CartEmpty() {
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    setSavedCount(readSavedForLater().length);
  }, []);

  return (
    <Wrapper $withSaved={savedCount > 0}>
      <EmptyState
        illustration="bag"
        title="Your cart is empty"
        action={<Link href="/">Continue shopping</Link>}
      >
        {savedCount > 0
          ? `You have ${savedCount} saved ${savedCount === 1 ? "item" : "items"} below.`
          : "Find gear for your next trip in our categories."}
      </EmptyState>
      <PopularCategories title="Popular categories" />
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $withSaved: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
  padding-block: ${({ $withSaved }) => ($withSaved ? spacing.lg : spacing.xxxl)};

  ${({ $withSaved }) =>
    $withSaved &&
    css`
      margin-bottom: ${spacing.xl};
    `}
`;
