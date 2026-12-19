import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";

type MobileFilterButtonProps = { activeCount: number; onClick: () => void };

export function MobileFilterButton({ activeCount, onClick }: MobileFilterButtonProps) {
  return (
    <Toggle type="button" onClick={onClick} aria-haspopup="dialog">
      <Icon name="filter" size={18} />
      {activeCount > 0 ? `Filter (${activeCount})` : "Filter"}
    </Toggle>
  );
}

const Toggle = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  cursor: pointer;

  ${breakpoints.lg} {
    display: none;
  }
`;
