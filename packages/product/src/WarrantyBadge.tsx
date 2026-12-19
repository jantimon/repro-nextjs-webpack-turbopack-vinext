import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Icon } from "@example/ui";

type WarrantyBadgeProps = { years: number };

export function WarrantyBadge({ years }: WarrantyBadgeProps) {
  return (
    <Badge>
      <Icon name="shield" size={16} />
      <span>{years}-year warranty</span>
    </Badge>
  );
}

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  max-width: 100%;
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  & > svg {
    flex-shrink: 0;
    fill: ${colors.primarySubtle};
    stroke: ${colors.primary};
    stroke-width: 1.75;
  }

  & > span {
    ${truncate};
  }
`;
