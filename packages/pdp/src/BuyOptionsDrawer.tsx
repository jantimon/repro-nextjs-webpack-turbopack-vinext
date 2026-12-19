import { useState } from "react";
import { styled } from "@yak/react";
import { type Product, formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Drawer, QuantityStepper } from "@example/ui";
import { AddToCartButton } from "./AddToCartButton";
import { ColorPicker } from "./ColorPicker";
import { DeliveryOptionsSummary } from "./DeliveryOptionsSummary";
import { getProductDetails, getSoldOutSizes } from "./productDetails";
import { SizePicker } from "./SizePicker";
import { StockLevel } from "./StockLevel";

type BuyOptionsDrawerProps = { onClose: () => void; product: Product };

const MAX_QUANTITY = 10;

export default function BuyOptionsDrawer({ onClose, product }: BuyOptionsDrawerProps) {
  const { sizes = [], sizeChart } = getProductDetails(product);
  const soldOut = getSoldOutSizes(product, sizes);
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const needsSize = sizes.length > 0 && size === "";

  return (
    <Drawer
      open
      onClose={onClose}
      title="Choose your options"
      footer={
        <Footer>
          <Total>
            <span>Total</span>
            <strong>{formatPrice(product.price * quantity)}</strong>
          </Total>
          <AddToCartButton
            product={product}
            color={color}
            quantity={quantity}
            disabled={needsSize || product.stock === 0}
          />
        </Footer>
      }
    >
      <Options>
        <p>{product.name}</p>
        {product.colors.length > 1 && (
          <ColorPicker colors={product.colors} value={color} onChange={setColor} />
        )}
        {sizes.length > 0 && (
          <SizePicker
            sizes={sizes}
            soldOut={soldOut}
            value={size}
            onChange={setSize}
            chart={sizeChart}
          />
        )}
        <div>
          <h3>Quantity</h3>
          <QuantityStepper
            value={quantity}
            max={Math.min(MAX_QUANTITY, Math.max(product.stock, 1))}
            onChange={setQuantity}
          />
        </div>
        <StockLevel stock={product.stock} sizes={sizes} />
        <DeliveryOptionsSummary product={product} />
      </Options>
    </Drawer>
  );
}

const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};

  & > p {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & h3 {
    margin-bottom: ${spacing.sm};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }
`;

const Footer = styled.div`
  display: grid;
  gap: ${spacing.md};

  ${breakpoints.sm} {
    grid-template-columns: auto 1fr;
    align-items: center;
  }
`;

const Total = styled.p`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > strong {
    color: ${colors.text};
    font-size: ${fontSize.lg};
  }

  ${breakpoints.sm} {
    flex-direction: column;
    gap: 0;
  }
`;
