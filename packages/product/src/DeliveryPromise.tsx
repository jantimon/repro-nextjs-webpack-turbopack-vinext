import { css, styled } from "@yak/react";
import { fontSize, fontWeight } from "@example/theme";

type DeliveryPromiseProps = { deliveryDays: number };

function deliveryText(days: number): string {
  if (days <= 1) {
    return "Delivered tomorrow";
  }
  if (days <= 7) {
    return `Delivered in ${days} days`;
  }
  const weeks = Math.ceil(days / 7);
  return `Delivered in about ${weeks} weeks`;
}

export function DeliveryPromise({ deliveryDays }: DeliveryPromiseProps) {
  const fast = deliveryDays <= 1;
  return <Text $fast={fast}>{deliveryText(deliveryDays)}</Text>;
}

const Text = styled.span<{ $fast: boolean }>`
  font-size: ${fontSize.xs};
  white-space: nowrap;

  ${({ $fast }) =>
    $fast &&
    css`
      font-weight: ${fontWeight.bold};
    `}
`;
