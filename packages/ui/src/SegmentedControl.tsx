import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, motion, radius, resetButton, spacing } from "@example/theme";

type SegmentedControlProps = {
  label: string;
  value: string;
  options: { value: string; label: ReactNode }[];
  onChange: (value: string) => void;
};

export function SegmentedControl({ label, value, options, onChange }: SegmentedControlProps) {
  return (
    <Group role="group" aria-label={label}>
      {options.map((option) => (
        <Segment
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          $selected={option.value === value}
        >
          {option.label}
        </Segment>
      ))}
    </Group>
  );
}

const Group = styled.div`
  display: inline-flex;
  padding: ${spacing.xxs};
  border-radius: ${radius.pill};
  background: ${colors.surfaceRaised};
`;

const Segment = styled.button<{ $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.xs} ${spacing.md};
  border-radius: ${radius.pill};
  color: ${({ $selected }) => ($selected ? colors.text : colors.textMuted)};
  font-size: ${fontSize.sm};
  transition: background-color ${motion.fast};

  ${({ $selected }) =>
    $selected &&
    css`
      background: ${colors.surface};
      box-shadow: 0 1px 2px ${colors.overlay};
    `}
`;
