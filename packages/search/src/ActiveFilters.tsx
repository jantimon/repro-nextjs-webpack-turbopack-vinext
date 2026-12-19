import { css, styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Button, ScrollArea } from "@example/ui";
import { FilterChip } from "./FilterChip";
import { emptyFilters, type FilterState, getActiveFilters } from "./filters";

type ActiveFiltersProps = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
};

export function ActiveFilters({ filters, onChange }: ActiveFiltersProps) {
  const active = getActiveFilters(filters);
  if (active.length === 0) {
    return null;
  }
  return (
    <ScrollArea label="Active filters">
      <List $dense={active.length > 4}>
        {active.map((filter) => (
          <li key={filter.id}>
            <FilterChip label={filter.label} onRemove={() => onChange(filter.remove(filters))} />
          </li>
        ))}
        {active.length > 1 && (
          <li>
            <Button variant="ghost" size="sm" onClick={() => onChange(emptyFilters)}>
              Clear all
            </Button>
          </li>
        )}
      </List>
    </ScrollArea>
  );
}

const List = styled.ul<{ $dense: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};

  ${({ $dense }) =>
    $dense &&
    css`
      gap: ${spacing.xs};
    `}

  ${breakpoints.md} {
    flex-wrap: wrap;
  }
`;
