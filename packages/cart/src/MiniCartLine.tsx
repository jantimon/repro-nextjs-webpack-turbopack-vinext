import { styled } from "@yak/react";
import { formatPrice, useCart } from "@example/data";
import { ProductImage } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { QuantityStepper } from "@example/ui";
import { DeliveryDateNote } from "./DeliveryDateNote";
import { RemoveLineButton } from "./RemoveLineButton";
import { SaveForLaterButton } from "./SaveForLaterButton";
import type { CartItem } from "./serviceData";
import { StockDot } from "./StockDot";
import { stockLevel } from "./storeData";

export function MiniCartLine({ item }: { item: CartItem }) {
  const { setQuantity } = useCart();
  const { product, quantity, color } = item;

  return (
    <Line>
      <ProductImage category={product.category} name={product.name} />
      <Body>
        <Name>{product.name}</Name>
        <span>
          <StockDot level={stockLevel(product.stock)} /> {color} · {formatPrice(product.price)}
        </span>
        <DeliveryDateNote deliveryDays={product.deliveryDays} inStock={product.stock > 0} />
        <Controls>
          <QuantityStepper
            value={quantity}
            min={1}
            max={Math.max(product.stock, quantity)}
            size="sm"
            onChange={(value) => setQuantity(product.slug, value)}
          />
          <SaveForLaterButton productSlug={product.slug} compact />
          <RemoveLineButton productSlug={product.slug} compact />
        </Controls>
      </Body>
    </Line>
  );
}

const Line = styled.li`
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: 80px 1fr;
  }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  min-width: 0;
  font-size: ${fontSize.sm};
`;

const Name = styled.p`
  ${truncate};
  font-weight: ${fontWeight.bold};
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  margin-top: ${spacing.xs};
`;
