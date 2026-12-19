import { css, styled } from "@yak/react";
import { pluralize, type Category } from "@example/data";
import { breakpoints, fontSize, fontWeight, lineHeight, spacing, truncate } from "@example/theme";
import { SearchScopeNote } from "./SearchScopeNote";

type SearchHeaderProps = { query: string; resultCount: number; category?: Category };

export function SearchHeader({ query, resultCount, category }: SearchHeaderProps) {
  const isLongQuery = query.length > 32;
  return (
    <Wrapper>
      <Title $long={isLongQuery}>{query ? `Results for “${query}”` : "Search"}</Title>
      <p>{pluralize(resultCount, "product", "products")}</p>
      {query && <SearchScopeNote query={query} category={category} />}
    </Wrapper>
  );
}

const Wrapper = styled.header`
  display: grid;
  gap: ${spacing.xs};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: ${spacing.sm} ${spacing.lg};
  }
`;

const Title = styled.h1<{ $long: boolean }>`
  ${truncate};
  font-size: ${fontSize.xxl};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  ${breakpoints.md} {
    font-size: ${fontSize.display};
  }

  ${({ $long }) =>
    $long &&
    css`
      font-size: ${fontSize.xl};

      ${breakpoints.md} {
        font-size: ${fontSize.xxl};
      }
    `}
`;
