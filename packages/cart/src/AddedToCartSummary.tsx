import { styled } from "@yak/react";
import { formatPrice, type Product, useCart } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { QuantityStepper } from "@example/ui";

export function AddedToCartSummary({ product }: { product: Product }) {
  const { lines, setQuantity } = useCart();
  const line = lines.find((entry) => entry.productSlug === product.slug);
  const quantity = line?.quantity ?? 1;

  return (
    <Row>
      <div>
        <strong>{product.name}</strong>
        <Meta>
          {product.brand}
          {line && ` · ${line.color}`} · {formatPrice(product.price)} each
        </Meta>
      </div>
      <QuantityStepper
        value={quantity}
        min={1}
        max={Math.max(product.stock, 1)}
        size="sm"
        onChange={(value) => setQuantity(product.slug, value)}
      />
      <strong>{formatPrice(product.price * quantity)}</strong>
    </Row>
  );
}

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  font-size: ${fontSize.sm};

  & > strong {
    font-weight: ${fontWeight.bold};
    text-align: right;
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr auto auto;
    font-size: ${fontSize.md};
  }
`;

const Meta = styled.span`
  display: block;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
