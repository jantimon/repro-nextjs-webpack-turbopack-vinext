import { css, styled } from "@yak/react";
import { breakpoints } from "@example/theme";
import { SegmentedControl } from "@example/ui";
import type { ListingView } from "./filters";

type ViewToggleProps = {
  value: ListingView;
  onChange: (value: ListingView) => void;
  disabled?: boolean;
};

const options = [
  { value: "grid", label: "Grid" },
  { value: "list", label: "List" },
];

// Phones always show the grid; the list rows need a wider screen.
export function ViewToggle({ value, onChange, disabled = false }: ViewToggleProps) {
  return (
    <Wrapper $disabled={disabled}>
      <SegmentedControl
        label="View"
        value={value}
        options={options}
        onChange={(next) => onChange(next === "list" ? "list" : "grid")}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $disabled: boolean }>`
  display: none;

  ${breakpoints.md} {
    display: block;
  }

  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.5;
      pointer-events: none;
    `}
`;
