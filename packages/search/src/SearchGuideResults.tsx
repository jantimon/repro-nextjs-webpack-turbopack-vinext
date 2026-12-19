import { styled } from "@yak/react";
import { searchGuides } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { SearchGuideResult } from "./SearchGuideResult";

type SearchGuideResultsProps = { query: string; limit?: number };

export function SearchGuideResults({ query, limit = 6 }: SearchGuideResultsProps) {
  const results = query.trim() ? searchGuides(query.trim()).slice(0, limit) : [];
  if (results.length === 0) {
    return null;
  }
  return (
    <List aria-label="Guides">
      {results.map((guide) => (
        <SearchGuideResult key={guide.id} guide={guide} query={query} />
      ))}
    </List>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.lg};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;
