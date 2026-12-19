import { styled } from "@yak/react";
import { colors, radius, spacing } from "@example/theme";
import { Badge } from "@example/ui";
import type { OrderStatus } from "./accountData";

const statuses: Record<
  OrderStatus,
  { label: string; tone: "neutral" | "accent" | "success" | "warning"; dot: string }
> = {
  processing: { label: "Processing", tone: "warning", dot: colors.warning },
  shipped: { label: "Shipped", tone: "accent", dot: colors.accent },
  delivered: { label: "Delivered", tone: "success", dot: colors.success },
  returned: { label: "Returned", tone: "neutral", dot: colors.textMuted },
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, tone } = statuses[status];
  return (
    <Badge tone={tone}>
      <Dot $status={status} aria-hidden="true" />
      {label}
    </Badge>
  );
}

const Dot = styled.span<{ $status: OrderStatus }>`
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: ${spacing.xs};
  border-radius: ${radius.pill};
  background: ${({ $status }) => statuses[$status].dot};
  vertical-align: middle;
`;
