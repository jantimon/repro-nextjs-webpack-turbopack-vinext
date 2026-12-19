import { css, styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineClamp2,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Drawer, LinkButton } from "@example/ui";
import { EcoScore } from "./EcoScore";
import { KeySpecs } from "./KeySpecs";
import { Price } from "./Price";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Rating";
import { ShippingNote } from "./ShippingNote";
import { WarrantyBadge } from "./WarrantyBadge";
import { WeightLabel } from "./WeightLabel";

type CompareDrawerProps = {
  onClose: () => void;
  products: Product[];
  onRemove: (slug: string) => void;
};

type Score = "A" | "B" | "C" | "D" | "E";

const warrantyYears: Record<string, number> = {
  Tarnwick: 5,
  "Sorrel Peak": 3,
  Brackfell: 10,
  Hollin: 2,
  Ollvan: 3,
};

function ecoScoreFor(product: Product): Score {
  if (product.tags.includes("eco")) {
    return "A";
  }
  return product.weightGrams < 1000 ? "B" : "C";
}

export default function CompareDrawer({ onClose, products, onRemove }: CompareDrawerProps) {
  const lightest = Math.min(...products.map((product) => product.weightGrams));
  const cheapest = Math.min(...products.map((product) => product.price));

  return (
    <Drawer
      open
      onClose={onClose}
      title={`Compare ${products.length} products`}
      footer={<LinkButton href="/compare">Open full comparison</LinkButton>}
    >
      <Columns>
        {products.map((product) => (
          <Column key={product.slug} $best={product.price === cheapest && products.length > 1}>
            <ProductImage category={product.category} name={product.name} />
            <Name>{product.name}</Name>
            <Price price={product.price} previousPrice={product.previousPrice} />
            <Rating value={product.rating} count={product.reviewCount} />
            <WeightLabel grams={product.weightGrams} />
            {product.weightGrams === lightest && products.length > 1 && <em>Lightest</em>}
            <KeySpecs product={product} max={3} />
            <EcoScore score={ecoScoreFor(product)} />
            <WarrantyBadge years={warrantyYears[product.brand] ?? 2} />
            <ShippingNote price={product.price} />
            <RemoveButton type="button" onClick={() => onRemove(product.slug)}>
              Remove
            </RemoveButton>
          </Column>
        ))}
      </Columns>
    </Drawer>
  );
}

const Columns = styled.ul`
  display: grid;
  grid-auto-columns: minmax(160px, 1fr);
  grid-auto-flow: column;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  overflow-x: auto;
  list-style: none;

  ${breakpoints.md} {
    grid-auto-columns: minmax(180px, 1fr);
  }
`;

const Column = styled.li<{ $best: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding: ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  font-size: ${fontSize.sm};

  & > em {
    align-self: flex-start;
    padding: ${spacing.xxs} ${spacing.sm};
    border-radius: ${radius.pill};
    background: ${colors.primarySubtle};
    color: ${colors.primary};
    font-size: ${fontSize.xs};
    font-style: normal;
  }

  ${({ $best }) =>
    $best &&
    css`
      border-color: ${colors.success};
      background: ${colors.successSubtle};
    `}
`;

const Name = styled.strong`
  ${lineClamp2};
  font-weight: ${fontWeight.bold};
`;

const RemoveButton = styled.button`
  ${resetButton};
  margin-top: auto;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  text-decoration: underline;
`;
