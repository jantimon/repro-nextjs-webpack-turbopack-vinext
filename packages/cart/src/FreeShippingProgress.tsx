import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import { ProgressBar } from "@example/ui";
import { freeDeliveryFrom } from "./serviceData";

type FreeShippingProgressProps = { subtotal: number };

export function FreeShippingProgress({ subtotal }: FreeShippingProgressProps) {
  const missing = Math.max(0, freeDeliveryFrom - subtotal);
  const reached = missing === 0;
  const percent = Math.min(100, Math.round((subtotal / freeDeliveryFrom) * 100));

  return (
    <Wrapper>
      <Text $reached={reached}>
        {reached
          ? "Your order ships for free."
          : `Add ${formatPrice(missing)} more for free delivery.`}
      </Text>
      <ProgressBar
        value={percent}
        label={`${percent}% of the way to free delivery`}
        tone={reached ? "success" : "primary"}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

const Text = styled.p<{ $reached: boolean }>`
  color: ${({ $reached }) => ($reached ? colors.success : colors.text)};
  font-size: ${fontSize.sm};
  font-weight: ${({ $reached }) => ($reached ? fontWeight.bold : fontWeight.regular)};
`;
