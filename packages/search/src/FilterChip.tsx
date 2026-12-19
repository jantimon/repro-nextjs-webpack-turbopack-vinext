import { styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";

type FilterChipProps = { label: string; onRemove: () => void };

export function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <Chip type="button" onClick={onRemove} aria-label={`Remove filter: ${label}`}>
      {label}
      <Icon name="close" size={14} />
    </Chip>
  );
}

const Chip = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.xs} ${spacing.sm} ${spacing.xs} ${spacing.md};
  border: 1px solid ${colors.primary};
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: ${colors.surface};
  }
`;
