import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

type DeliveryBadgeProps = { deliveryDays: number };

function deliveryLabel(days: number): string {
  if (days <= 1) {
    return "Delivered tomorrow";
  }
  if (days <= 3) {
    return `Delivered in ${days} days`;
  }
  return `Ships within ${Math.ceil(days / 5)} ${days > 5 ? "weeks" : "week"}`;
}

export function DeliveryBadge({ deliveryDays }: DeliveryBadgeProps) {
  return <Pill $fast={deliveryDays <= 1}>{deliveryLabel(deliveryDays)}</Pill>;
}

const Pill = styled.span<{ $fast: boolean }>`
  display: inline-block;
  padding: ${spacing.xxs} ${spacing.sm};
  border-radius: ${radius.pill};
  background: ${({ $fast }) => ($fast ? colors.successSubtle : colors.surfaceRaised)};
  color: ${({ $fast }) => ($fast ? colors.success : colors.textMuted)};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
`;
