import { css, styled } from "@yak/react";
import { PopularCategories } from "@example/product";
import { breakpoints, spacing } from "@example/theme";
import { EmptyState, LinkButton } from "@example/ui";
import { SearchTips } from "./SearchTips";

type SearchEmptyProps = { query: string };

export function SearchEmpty({ query }: SearchEmptyProps) {
  const hasQuery = query.trim().length > 0;
  return (
    <Layout $withTips={hasQuery}>
      <EmptyState
        illustration="compass"
        title={hasQuery ? `Nothing found for “${query}”` : "What are you looking for?"}
        action={<LinkButton href="/">Back to the home page</LinkButton>}
      >
        {hasQuery
          ? "We could not find a product that matches all of your words."
          : "Type a product, a brand or a town into the search field above."}
      </EmptyState>
      {hasQuery && <SearchTips />}
      <PopularCategories title="Popular categories" />
    </Layout>
  );
}

const Layout = styled.div<{ $withTips: boolean }>`
  display: grid;
  gap: ${spacing.xl};

  ${({ $withTips }) =>
    $withTips &&
    css`
      ${breakpoints.lg} {
        grid-template-columns: 3fr 2fr;
        align-items: start;

        & > :last-child {
          grid-column: 1 / -1;
        }
      }
    `}
`;
