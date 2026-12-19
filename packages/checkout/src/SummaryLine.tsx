import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { BrandName, Price, ProductImage, VariantSummary } from "@example/product";
import { colors, fontSize, lineClamp2, spacing } from "@example/theme";

type SummaryLineProps = { product: Product; quantity: number; color: string };

export function SummaryLine({ product, quantity, color }: SummaryLineProps) {
  return (
    <Row>
      <ProductImage category={product.category} name={product.name} />
      <div>
        <BrandName brand={product.brand} />
        <Name>{product.name}</Name>
        <VariantSummary color={color} />
        {quantity > 1 && <small>Qty {quantity}</small>}
      </div>
      <Price price={product.price * quantity} />
    </Row>
  );
}

const Row = styled.li`
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  align-items: start;
  gap: ${spacing.md};
  font-size: ${fontSize.sm};

  & small {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;

const Name = styled.p`
  ${lineClamp2};
  margin: 0;
  color: ${colors.text};
`;
