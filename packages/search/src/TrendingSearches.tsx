import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, spacing, visuallyHidden } from "@example/theme";
import { RelatedSearchChip } from "./RelatedSearchChip";
import { trendingQueries } from "./searchContent";

export function TrendingSearches({ limit = 6 }: { limit?: number }) {
  return (
    <Wrapper aria-labelledby="trending-searches">
      <h3 id="trending-searches">Trending now</h3>
      <ul>
        {trendingQueries.slice(0, limit).map((query) => (
          <RelatedSearchChip key={query} query={query} />
        ))}
      </ul>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  & h3 {
    ${visuallyHidden};
  }

  & ul {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.sm};
  }

  ${breakpoints.md} {
    & h3 {
      position: static;
      width: auto;
      height: auto;
      margin-bottom: ${spacing.sm};
      clip-path: none;
      font-size: ${fontSize.sm};
      font-weight: ${fontWeight.bold};
    }
  }
`;
