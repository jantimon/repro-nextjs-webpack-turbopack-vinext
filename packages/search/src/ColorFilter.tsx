import { css, styled } from "@yak/react";
import { focusRing, fontSize, radius, spacing } from "@example/theme";
import { type FilterOption, swatches, toggleValue } from "./filters";

type ColorFilterProps = {
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
};

export function ColorFilter({ options, selected, onChange }: ColorFilterProps) {
  return (
    <Swatches>
      {options.map((option) => {
        const checked = selected.includes(option.value);
        return (
          <li key={option.value}>
            <Swatch
              type="button"
              aria-pressed={checked}
              title={`${option.label} (${option.count})`}
              $color={swatches[option.value] ?? "transparent"}
              $checked={checked}
              onClick={() => onChange(toggleValue(selected, option.value))}
            />
            <span>{option.label}</span>
          </li>
        );
      })}
    </Swatches>
  );
}

const Swatches = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: ${spacing.sm};
  font-size: ${fontSize.xs};
  text-align: center;

  & li {
    display: grid;
    justify-items: center;
    gap: ${spacing.xxs};
  }
`;

const Swatch = styled.button<{ $color: string; $checked: boolean }>`
  ${focusRing};
  width: 32px;
  height: 32px;
  border: 1px solid currentColor;
  border-radius: ${radius.pill};
  background: ${({ $color }) => $color};
  cursor: pointer;

  ${({ $checked }) =>
    $checked &&
    css`
      outline: 2px solid currentColor;
      outline-offset: 2px;
    `}
`;
