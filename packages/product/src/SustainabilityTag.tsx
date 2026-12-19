import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Tooltip } from "@example/ui";

type SustainabilityTagProps = { label?: string };

export function SustainabilityTag({ label = "Recycled" }: SustainabilityTagProps) {
  return (
    <Tooltip content="At least half of the main fabric is recycled or bio-based. Checked by our sourcing team.">
      <Tag>
        <span aria-hidden="true">♻</span>
        {label}
      </Tag>
    </Tooltip>
  );
}

const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xxs};
  padding: ${spacing.xxs} ${spacing.sm};
  border: 1px solid ${colors.success};
  border-radius: ${radius.pill};
  background: ${colors.successSubtle};
  color: ${colors.success};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  cursor: help;
`;
