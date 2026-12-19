import { type KeyboardEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, radius, spacing } from "@example/theme";
import { Skeleton } from "@example/ui";
import { SearchSuggestion } from "./SearchSuggestion";

type SearchSuggestionListProps = {
  query: string;
  suggestions: string[];
  loading: boolean;
  onSelect: (suggestion: string) => void;
};

export function SearchSuggestionList({
  query,
  suggestions,
  loading,
  onSelect,
}: SearchSuggestionListProps) {
  const [activeIndex, setActiveIndex] = useState(-1);

  if (loading) {
    return (
      <Placeholder aria-hidden>
        <Skeleton height="20px" width="60%" />
        <Skeleton height="20px" width="45%" />
        <Skeleton height="20px" width="52%" />
      </Placeholder>
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + step + suggestions.length) % suggestions.length);
    } else if (event.key === "Enter" && activeIndex >= 0 && activeIndex < suggestions.length) {
      onSelect(suggestions[activeIndex]);
    }
  }

  return (
    <List
      role="listbox"
      aria-label="Search suggestions"
      aria-activedescendant={activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined}
      tabIndex={0}
      $empty={suggestions.length === 0}
      onKeyDown={handleKeyDown}
    >
      {suggestions.map((suggestion, index) => (
        <SearchSuggestion
          key={suggestion}
          id={`suggestion-${index}`}
          suggestion={suggestion}
          query={query}
          active={index === activeIndex}
          onSelect={onSelect}
        />
      ))}
    </List>
  );
}

const List = styled.ul<{ $empty: boolean }>`
  ${focusRing};
  display: grid;
  gap: ${spacing.xxs};
  border-radius: ${radius.sm};

  ${({ $empty }) =>
    $empty &&
    css`
      display: none;
    `}

  &:focus-visible {
    background: ${colors.surface};
  }
`;

const Placeholder = styled.div`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.sm} ${spacing.md};
`;
