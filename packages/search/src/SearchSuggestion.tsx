import { styled } from "@yak/react";
import { colors, fontSize, radius, resetButton, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { QueryHighlight } from "./QueryHighlight";

type SearchSuggestionProps = {
  id: string;
  suggestion: string;
  query: string;
  active: boolean;
  onSelect: (suggestion: string) => void;
};

export function SearchSuggestion({
  id,
  suggestion,
  query,
  active,
  onSelect,
}: SearchSuggestionProps) {
  return (
    <li id={id} role="option" aria-selected={active}>
      <Row type="button" tabIndex={-1} $active={active} onClick={() => onSelect(suggestion)}>
        <IconSlot>
          <Icon name="search" size={16} />
        </IconSlot>
        <QueryHighlight text={suggestion} query={query} />
      </Row>
    </li>
  );
}

const Row = styled.button<{ $active: boolean }>`
  ${resetButton};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  background: ${({ $active }) => ($active ? colors.primarySubtle : "transparent")};
  font-size: ${fontSize.md};
  text-align: left;

  &:hover {
    background: ${colors.surfaceRaised};
  }
`;

const IconSlot = styled.span`
  display: inline-flex;
  color: ${colors.textMuted};
`;
