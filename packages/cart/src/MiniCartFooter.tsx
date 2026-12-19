import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { colors, fontSize, spacing, truncate } from "@example/theme";
import { Button } from "@example/ui";
import { CheckoutButton } from "./CheckoutButton";
import { Instalments } from "./Instalments";
import { freeDeliveryFrom } from "./serviceData";
import { SummaryRow } from "./SummaryRow";

type MiniCartFooterProps = {
  subtotal: number;
  itemCount: number;
  onNavigate: () => void;
};

export function MiniCartFooter({ subtotal, itemCount, onNavigate }: MiniCartFooterProps) {
  const router = useRouter();
  const deliveryHint =
    subtotal >= freeDeliveryFrom ? "Free delivery" : "Delivery costs are added at checkout";

  const goToCart = () => {
    onNavigate();
    void router.push("/cart");
  };

  return (
    <Footer>
      <dl>
        <SummaryRow
          label={`Subtotal (${itemCount} ${itemCount === 1 ? "item" : "items"})`}
          amount={subtotal}
          strong
        />
      </dl>
      <Hint>{deliveryHint}</Hint>
      <Instalments total={subtotal} />
      <CheckoutButton fullWidth />
      <Button variant="secondary" fullWidth onClick={goToCart}>
        View cart
      </Button>
    </Footer>
  );
}

const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding-top: ${spacing.md};
  border-top: 1px solid ${colors.border};
`;

const Hint = styled.p`
  ${truncate};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
