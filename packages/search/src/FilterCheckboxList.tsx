import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, resetButton, spacing } from "@example/theme";
import { Checkbox } from "@example/ui";
import { type FilterOption, toggleValue } from "./filters";

type FilterCheckboxListProps = {
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  visibleCount?: number;
};

export function FilterCheckboxList({
  options,
  selected,
  onChange,
  visibleCount = 5,
}: FilterCheckboxListProps) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = options.length - visibleCount;
  const visible = expanded ? options : options.slice(0, visibleCount);

  return (
    <List $expanded={expanded}>
      {visible.map((option) => (
        <li key={option.value}>
          <Checkbox
            label={option.label}
            count={option.count}
            checked={selected.includes(option.value)}
            onChange={() => onChange(toggleValue(selected, option.value))}
          />
        </li>
      ))}
      {hiddenCount > 0 && (
        <li>
          <button type="button" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show less" : `Show ${hiddenCount} more`}
          </button>
        </li>
      )}
    </List>
  );
}

const List = styled.ul<{ $expanded: boolean }>`
  display: grid;
  gap: ${spacing.xs};

  ${({ $expanded }) =>
    $expanded &&
    css`
      max-height: 320px;
      overflow-y: auto;
    `}

  & button {
    ${resetButton};
    margin-top: ${spacing.xs};
    color: ${colors.primary};
    font-size: ${fontSize.sm};
    text-decoration: underline;
  }
`;
