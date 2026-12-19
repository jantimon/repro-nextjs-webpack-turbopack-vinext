import { useId } from "react";
import { styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
  visuallyHidden,
} from "@example/theme";
import { Icon } from "./Icon";

type SelectProps = {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  hideLabel?: boolean;
};

export function Select({ label, value, options, onChange, hideLabel = false }: SelectProps) {
  const selectId = useId();
  return (
    <Field>
      <label htmlFor={selectId} data-hidden={hideLabel || undefined}>
        {label}
      </label>
      <Control id={selectId} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Control>
      <Icon name="chevronDown" size={18} />
    </Field>
  );
}

const Field = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.xs};

  & > select,
  & > svg {
    grid-row: 2;
    grid-column: 1;
  }

  & > svg {
    align-self: center;
    justify-self: end;
    margin-right: ${spacing.sm};
    color: ${colors.textMuted};
    pointer-events: none;
  }

  & > label {
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }

  & > label[data-hidden] {
    ${visuallyHidden};
  }
`;

const Control = styled.select`
  ${focusRing};
  appearance: none;
  min-width: 0;
  padding: ${spacing.sm} ${spacing.xxl} ${spacing.sm} ${spacing.md};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  color: ${colors.text};
  font: inherit;
  font-size: ${fontSize.sm};
  cursor: pointer;

  &:hover {
    border-color: ${colors.text};
  }
`;
