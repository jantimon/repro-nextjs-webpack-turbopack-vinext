import { styled } from "@yak/react";
import { Select } from "@example/ui";
import { type SortOrder, sortOptions } from "./filters";

type SortSelectProps = { value: SortOrder; onChange: (value: SortOrder) => void };

function isSortOrder(value: string): value is SortOrder {
  return sortOptions.some((option) => option.value === value);
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <Wrapper>
      <Select
        label="Sort by"
        hideLabel
        value={value}
        options={sortOptions}
        onChange={(next) => {
          if (isSortOrder(next)) {
            onChange(next);
          }
        }}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  min-width: 190px;
`;
