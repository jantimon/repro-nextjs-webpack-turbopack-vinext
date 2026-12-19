import { css, styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { ratingSteps } from "./filters";

type RatingFilterProps = { value: number; onChange: (value: number) => void };

export function RatingFilter({ value, onChange }: RatingFilterProps) {
  return (
    <Options role="radiogroup" aria-label="Minimum rating">
      {ratingSteps.map((step) => {
        const checked = value === step;
        return (
          <Option
            key={step}
            type="button"
            role="radio"
            aria-checked={checked}
            $checked={checked}
            onClick={() => onChange(checked ? 0 : step)}
          >
            <Icon name="star" size={16} />
            {step} and up
          </Option>
        );
      })}
    </Options>
  );
}

const Options = styled.div`
  display: grid;
  gap: ${spacing.xxs};
`;

const Option = styled.button<{ $checked: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.xs} ${spacing.sm};
  border: 1px solid transparent;
  border-radius: ${radius.sm};
  background: none;
  color: ${colors.text};
  font-size: ${fontSize.sm};
  cursor: pointer;

  & svg {
    color: ${colors.rating};
    fill: ${({ $checked }) => ($checked ? colors.rating : "none")};
  }

  ${({ $checked }) =>
    $checked &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}
`;
