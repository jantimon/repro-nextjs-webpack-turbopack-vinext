import Link from "next/link";
import { useState } from "react";
import { styled } from "@yak/react";
import { AddToCartFeedback, DeliveryDateNote, StoreAvailability } from "@example/cart";
import { type Product, useCart } from "@example/data";
import {
  ClubPrice,
  CompareButton,
  DealBadge,
  DeliveryBadge,
  KeySpecs,
  Price,
  PriceBadge,
  PriceHistoryHint,
  ProductImage,
  Rating,
  ShippingNote,
  SizeRange,
  WeightLabel,
} from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineClamp2,
  spacing,
} from "@example/theme";
import { Button, Card, Icon, Text } from "@example/ui";
import { weeklyDealEndsAt } from "./searchContent";

type ProductListRowProps = { product: Product };

export function ProductListRow({ product }: ProductListRowProps) {
  const { addToCart } = useCart();
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const inStock = product.stock > 0;
  const onSale = product.tags.includes("sale");

  function handleAdd() {
    addToCart(product.slug, product.colors[0]);
    setAddedSlug(product.slug);
  }

  return (
    <Card $interactive>
      <Layout>
        <Media>
          <ProductImage category={product.category} name={product.name} />
          {onSale && <DealBadge endsAt={weeklyDealEndsAt} />}
        </Media>

        <div>
          <Text as="span" size="xs" tone="muted">
            {product.brand}
          </Text>
          <Name href={`/product/${product.slug}`}>{product.name}</Name>
          <Rating value={product.rating} count={product.reviewCount} />
          <Summary>{product.summary}</Summary>
          <KeySpecs product={product} max={3} />
          <SizeRange product={product} />
          <WeightLabel grams={product.weightGrams} />
        </div>

        <Buy>
          <PriceBadge price={product.price} previousPrice={product.previousPrice} />
          <Price price={product.price} previousPrice={product.previousPrice} size="lg" />
          <ClubPrice price={product.price} />
          <PriceHistoryHint product={product} />
          <ShippingNote price={product.price} />
          <DeliveryBadge deliveryDays={product.deliveryDays} />
          <DeliveryDateNote deliveryDays={product.deliveryDays} inStock={inStock} />
          <StoreAvailability productSlug={product.slug} compact />
          <Button
            fullWidth
            disabled={!inStock}
            icon={<Icon name="cart" size={18} />}
            onClick={handleAdd}
          >
            {inStock ? "Add to cart" : "Sold out"}
          </Button>
          <CompareButton productSlug={product.slug} />
        </Buy>
      </Layout>
      <AddToCartFeedback productSlug={addedSlug} onClose={() => setAddedSlug(null)} />
    </Card>
  );
}

const Layout = styled.div`
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: ${spacing.md} ${spacing.lg};

  & > div {
    display: flex;
    flex-direction: column;
    gap: ${spacing.xs};
  }

  ${breakpoints.md} {
    grid-template-columns: 160px minmax(0, 1fr) 220px;
  }
`;

const Media = styled.div`
  position: relative;

  & > :nth-child(2) {
    position: absolute;
    top: ${spacing.xs};
    left: ${spacing.xs};
  }
`;

const Name = styled(Link)`
  ${focusRing};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};

  ${Card}:hover & {
    color: ${colors.primary};
    text-decoration: underline;
  }
`;

const Summary = styled.p`
  ${lineClamp2};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Buy = styled.div`
  grid-column: 1 / -1;
  align-items: stretch;
  padding-top: ${spacing.md};
  border-top: 1px solid ${colors.border};

  ${breakpoints.md} {
    grid-column: auto;
    padding-top: 0;
    padding-left: ${spacing.lg};
    border-top: 0;
    border-left: 1px solid ${colors.border};
  }
`;
