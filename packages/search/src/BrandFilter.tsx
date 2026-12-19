import { useState } from "react";
import { styled } from "@yak/react";
import { BrandLogo } from "@example/product";
import { spacing, truncate } from "@example/theme";
import { Checkbox, TextField } from "@example/ui";
import { type FilterOption, toggleValue } from "./filters";

type BrandFilterProps = {
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
};

const SEARCH_FROM = 5;

export function BrandFilter({ options, selected, onChange }: BrandFilterProps) {
  const [term, setTerm] = useState("");
  const visible = options.filter((option) =>
    option.label.toLowerCase().includes(term.trim().toLowerCase()),
  );

  return (
    <List>
      {options.length >= SEARCH_FROM && (
        <li>
          <TextField
            label="Search brands"
            hideLabel
            type="search"
            placeholder="Search brands"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
        </li>
      )}
      {visible.map((option) => (
        <li key={option.value}>
          <Checkbox
            label={<BrandLogo brand={option.label} size="sm" />}
            count={option.count}
            checked={selected.includes(option.value)}
            onChange={() => onChange(toggleValue(selected, option.value))}
          />
        </li>
      ))}
      {visible.length === 0 && <li>No brand matches “{term}”.</li>}
    </List>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.xs};

  & li {
    ${truncate};
  }
`;
