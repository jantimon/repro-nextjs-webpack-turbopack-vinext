import { css, styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  resetButton,
} from "@example/theme";

type SizeOptionProps = {
  label: string;
  soldOut: boolean;
  selected: boolean;
  onSelect: () => void;
};

export function SizeOption({ label, soldOut, selected, onSelect }: SizeOptionProps) {
  return (
    <Option
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={soldOut ? `${label}, sold out` : label}
      disabled={soldOut}
      $selected={selected}
      $soldOut={soldOut}
      onClick={onSelect}
    >
      {label}
    </Option>
  );
}

const Option = styled.button<{ $selected: boolean; $soldOut: boolean }>`
  ${resetButton};
  ${focusRing};
  min-height: 44px;
  border: 1px solid ${({ $selected }) => ($selected ? colors.text : colors.border)};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  font-size: ${fontSize.sm};
  font-weight: ${({ $selected }) => ($selected ? fontWeight.bold : fontWeight.regular)};
  transition: border-color ${motion.fast};

  &:hover:not(:disabled) {
    border-color: ${colors.borderStrong};
  }

  ${({ $soldOut }) =>
    $soldOut &&
    css`
      color: ${colors.textMuted};
      text-decoration: line-through;
      background: ${colors.background};
      cursor: not-allowed;
    `}
`;
