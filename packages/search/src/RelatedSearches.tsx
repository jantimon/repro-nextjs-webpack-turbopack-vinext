import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { RelatedSearchChip } from "./RelatedSearchChip";
import { getRelatedQueries } from "./searchContent";

type RelatedSearchesProps = { query: string };

export function RelatedSearches({ query }: RelatedSearchesProps) {
  const related = getRelatedQueries(query);
  if (related.length === 0) {
    return null;
  }
  return (
    <nav aria-label="Related searches">
      <List>
        {related.map((item) => (
          <RelatedSearchChip key={item} query={item} />
        ))}
      </List>
    </nav>
  );
}

// Scrolls sideways to the screen edge on phones, wraps from tablets up.
const List = styled.ul`
  display: flex;
  gap: ${spacing.sm};
  margin-inline: calc(-1 * ${spacing.lg});
  padding-inline: ${spacing.lg};
  overflow-x: auto;
  scrollbar-width: none;

  ${breakpoints.md} {
    flex-wrap: wrap;
    margin-inline: 0;
    padding-inline: 0;
    overflow-x: visible;
  }
`;
