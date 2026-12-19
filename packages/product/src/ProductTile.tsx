import Link from "next/link";
import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { colors, fontWeight, lineClamp2, motion, spacing } from "@example/theme";
import { Card, Icon, IconButton } from "@example/ui";
import { AvailabilityLabel } from "./AvailabilityLabel";
import { ColorSwatches } from "./ColorSwatches";
import { LazyQuickViewDialog } from "./LazyQuickViewDialog";
import { Price } from "./Price";
import { ProductImage } from "./ProductImage";
import { ProductMeta } from "./ProductMeta";
import { ProductTileBadges } from "./ProductTileBadges";
import { QuickAddButton } from "./QuickAddButton";
import { Rating } from "./Rating";
import { WishlistButton } from "./WishlistButton";

export function ProductTile({ product }: { product: Product }) {
  const soldOut = product.stock === 0;
  const defaultColor = product.colors[0] ?? "";
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  return (
    <Card $interactive>
      <ProductImage category={product.category} name={product.name} />
      <ProductTileBadges product={product} />
      <WishlistSlot>
        <WishlistButton productSlug={product.slug} />
        <IconButton
          size="sm"
          label={`Quick view: ${product.name}`}
          icon={<Icon name="search" size={18} />}
          onClick={() => setQuickViewOpen(true)}
        />
      </WishlistSlot>
      <Body>
        <ProductMeta brand={product.brand} weightGrams={product.weightGrams} />
        <Name href={`/product/${product.slug}`}>{product.name}</Name>
        <Rating value={product.rating} count={product.reviewCount} />
        <ColorSwatches colors={product.colors} />
        <Price price={product.price} previousPrice={product.previousPrice} />
        <AvailabilityLabel stock={product.stock} deliveryDays={product.deliveryDays} />
      </Body>
      {!soldOut && (
        <Actions>
          <QuickAddButton productSlug={product.slug} color={defaultColor} />
        </Actions>
      )}
      {quickViewOpen && (
        <LazyQuickViewDialog product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </Card>
  );
}

const WishlistSlot = styled.div`
  position: absolute;
  top: ${spacing.md};
  right: ${spacing.md};
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  margin-top: ${spacing.md};
`;

// The link covers the whole card, so the tile is one click target.
const Name = styled(Link)`
  ${lineClamp2};
  color: ${colors.text};
  font-weight: ${fontWeight.medium};
  transition: color ${motion.fast};

  &:hover {
    color: ${colors.primary};
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
`;

const Actions = styled.div`
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: ${spacing.md};
`;
