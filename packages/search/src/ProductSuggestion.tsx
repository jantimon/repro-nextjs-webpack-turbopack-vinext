import Link from "next/link";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { Price, ProductImage, Rating } from "@example/product";
import { colors, focusRing, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Badge, Card } from "@example/ui";

type ProductSuggestionProps = {
  product: Product;
  onSelect?: () => void;
};

export function ProductSuggestion({ product, onSelect }: ProductSuggestionProps) {
  const soldOut = product.stock === 0;
  return (
    <Card $interactive>
      <Row>
        <Thumb>
          <ProductImage category={product.category} name={product.name} />
        </Thumb>
        <div>
          <Name href={`/product/${product.slug}`} onClick={onSelect}>
            {product.brand} {product.name}
          </Name>
          <Rating value={product.rating} count={product.reviewCount} />
          {soldOut && <Badge tone="warning">Sold out</Badge>}
        </div>
        <Price price={product.price} previousPrice={product.previousPrice} />
      </Row>
    </Card>
  );
}

const Row = styled.div`
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.md};
`;

const Thumb = styled.div`
  width: 56px;
`;

const Name = styled(Link)`
  ${truncate};
  ${focusRing};
  display: block;
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  ${Card}:hover & {
    color: ${colors.primary};
    text-decoration: underline;
  }
`;
