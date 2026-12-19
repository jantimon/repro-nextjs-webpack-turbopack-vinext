import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, resetButton, spacing } from "@example/theme";
import { Chip } from "@example/ui";

type RecentSearchesProps = {
  searches: string[];
  onSelect: (query: string) => void;
  onClear: () => void;
};

export function RecentSearches({ searches, onSelect, onClear }: RecentSearchesProps) {
  if (searches.length === 0) {
    return null;
  }
  return (
    <section aria-labelledby="recent-searches">
      <Top>
        <h3 id="recent-searches">Recent searches</h3>
        <button type="button" onClick={onClear}>
          Clear
        </button>
      </Top>
      <Chips>
        {searches.map((query) => (
          <li key={query}>
            <Chip onClick={() => onSelect(query)}>{query}</Chip>
          </li>
        ))}
      </Chips>
    </section>
  );
}

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: ${spacing.sm};

  & h3 {
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }

  & button {
    ${resetButton};
    font-size: ${fontSize.sm};
    text-decoration: underline;
  }
`;

const Chips = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};

  ${breakpoints.md} {
    gap: ${spacing.sm} ${spacing.md};
  }
`;
