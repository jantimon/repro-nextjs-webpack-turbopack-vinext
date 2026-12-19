import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, motion, radius, spacing, visuallyHidden } from "@example/theme";
import { Icon } from "./Icon";

type CheckboxProps = {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  count?: number;
};

export function Checkbox({ label, checked, onChange, count }: CheckboxProps) {
  return (
    <Row>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <Box aria-hidden="true">{checked && <Icon name="check" size={14} />}</Box>
      <span>{label}</span>
      {count !== undefined && <small>({count})</small>}
    </Row>
  );
}

const Row = styled.label`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  padding-block: ${spacing.xs};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  cursor: pointer;

  & > input {
    ${visuallyHidden};
  }

  & > input:focus-visible + span {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }

  & > small {
    margin-left: auto;
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    font-variant-numeric: tabular-nums;
  }

  & > input:checked + span {
    border-color: ${colors.primary};
    background: ${colors.primary};
    color: ${colors.textInverse};
  }
`;

const Box = styled.span`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  transition:
    background-color ${motion.fast},
    border-color ${motion.fast};
`;
