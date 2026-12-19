import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { Tooltip } from "@example/ui";
import { DeliveryPromise } from "./DeliveryPromise";

type Status = "inStock" | "low" | "soldOut";

type AvailabilityLabelProps = { stock: number; deliveryDays: number };

const LOW_STOCK = 5;

const statusColors: Record<Status, string> = {
  inStock: colors.success,
  low: colors.warning,
  soldOut: colors.borderStrong,
};

function getStatus(stock: number): Status {
  if (stock === 0) {
    return "soldOut";
  }
  return stock < LOW_STOCK ? "low" : "inStock";
}

export function AvailabilityLabel({ stock, deliveryDays }: AvailabilityLabelProps) {
  const status = getStatus(stock);
  const stockText =
    status === "soldOut"
      ? "Sold out, more on the way"
      : status === "low"
        ? `Only ${stock} left in our warehouse`
        : "In stock in our warehouse";

  return (
    <Row>
      <Tooltip content={stockText}>
        <Dot role="img" aria-label={stockText} $status={status} />
      </Tooltip>
      <DeliveryPromise deliveryDays={deliveryDays} />
    </Row>
  );
}

const Row = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Dot = styled.span<{ $status: Status }>`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: ${radius.pill};
  background: ${({ $status }) => statusColors[$status]};
`;
