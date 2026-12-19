import Link from "next/link";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  Price,
  ProductImage,
  QuickAddButton,
  Rating,
  RatingLink,
  WarrantyBadge,
} from "@example/product";
import { colors, focusRing, fontSize, fontWeight, lineClamp2, spacing } from "@example/theme";
import { Icon, IconButton } from "@example/ui";

type CompareColumnHeaderProps = {
  product: Product;
  warrantyYears: number;
  onRemove: (slug: string) => void;
};

export function CompareColumnHeader({
  product,
  warrantyYears,
  onRemove,
}: CompareColumnHeaderProps) {
  const soldOut = product.stock === 0;

  return (
    <Column scope="col">
      <div>
        <Remove>
          <IconButton
            size="sm"
            label={`Remove ${product.name} from comparison`}
            icon={<Icon name="close" size={16} />}
            onClick={() => onRemove(product.slug)}
          />
        </Remove>
        <ProductImage category={product.category} name={product.name} />
        <Name href={`/product/${product.slug}`}>
          {product.brand} {product.name}
        </Name>
        <Price price={product.price} previousPrice={product.previousPrice} />
        <Rating value={product.rating} />
        <RatingLink
          value={product.rating}
          count={product.reviewCount}
          href={`/product/${product.slug}/reviews`}
        />
        <WarrantyBadge years={warrantyYears} />
        {soldOut ? (
          <span>Sold out</span>
        ) : (
          <QuickAddButton productSlug={product.slug} color={product.colors[0] ?? ""} />
        )}
      </div>
    </Column>
  );
}

const Column = styled.th`
  position: relative;
  min-width: 180px;
  padding: ${spacing.md};
  font-weight: ${fontWeight.regular};
  text-align: left;
  vertical-align: top;

  & > div {
    display: grid;
    gap: ${spacing.xs};
  }

  & > div > span {
    color: ${colors.danger};
    font-size: ${fontSize.sm};
  }
`;

const Remove = styled.div`
  position: absolute;
  top: ${spacing.xs};
  right: ${spacing.xs};
  z-index: 1;
  border-radius: 50%;
  background: ${colors.surface};
`;

const Name = styled(Link)`
  ${lineClamp2};
  ${focusRing};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  text-decoration: none;

  &:hover {
    color: ${colors.primary};
  }
`;
