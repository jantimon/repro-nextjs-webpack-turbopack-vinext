import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import {
  colors,
  fontSize,
  fontWeight,
  motion,
  radius,
  spacing,
  visuallyHidden,
} from "@example/theme";

type RadioGroupProps = {
  name: string;
  value: string;
  options: { value: string; title: ReactNode; description?: ReactNode }[];
  onChange: (value: string) => void;
};

export function RadioGroup({ name, value, options, onChange }: RadioGroupProps) {
  return (
    <List role="radiogroup">
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <Option key={option.value} $checked={checked}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={checked}
              onChange={() => onChange(option.value)}
            />
            <Dot aria-hidden="true" $checked={checked} />
            <span>
              <strong>{option.title}</strong>
              {option.description && <small>{option.description}</small>}
            </span>
          </Option>
        );
      })}
    </List>
  );
}

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
`;

const Option = styled.label<{ $checked: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surface};
  cursor: pointer;
  transition: border-color ${motion.fast};

  & > input {
    ${visuallyHidden};
  }

  &:has(input:focus-visible) {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }

  & strong {
    display: block;
    font-weight: ${fontWeight.medium};
  }

  & small {
    display: block;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $checked }) =>
    $checked &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}
`;

const Dot = styled.span<{ $checked: boolean }>`
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  border: 1px solid ${colors.borderStrong};
  border-radius: 50%;
  background: ${colors.surface};

  ${({ $checked }) =>
    $checked &&
    css`
      border: 5px solid ${colors.primary};
    `}
`;
