import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { Instalments, ReturnPolicyNote, ServiceAddons, StoreAvailability } from "@example/cart";
import {
  ClubPrice,
  DealBadge,
  DeliveryBadge,
  KeySpecs,
  LoyaltyPoints,
  Price,
  PriceBadge,
  PriceHistoryHint,
  ReturnWindow,
  ShippingNote,
  WarrantyBadge,
} from "@example/product";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";
import { QuantityStepper, Stack } from "@example/ui";
import { AddToCartButton } from "./AddToCartButton";
import { ColorPicker } from "./ColorPicker";
import { DeliveryOptionsSummary } from "./DeliveryOptionsSummary";
import { HighlightList } from "./HighlightList";
import { getProductDetails, getSoldOutSizes } from "./productDetails";
import { getProductExtras } from "./productExtras";
import { ProductTitle } from "./ProductTitle";
import { SizePicker } from "./SizePicker";
import { StaffPick } from "./StaffPick";
import { StockLevel } from "./StockLevel";
import { TradeInHint } from "./TradeInHint";
import { UsageTags } from "./UsageTags";
import { WishlistShareRow } from "./WishlistShareRow";

const DEAL_ENDS_AT = "2026-12-24T23:59:00+01:00";
const MAX_PER_ORDER = 10;

export function BuyBox({ product }: { product: Product }) {
  const details = getProductDetails(product);
  const { stats } = getProductExtras(product);
  const sizes = details.sizes ?? [];
  const soldOutSizes = getSoldOutSizes(product, sizes);
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [size, setSize] = useState(sizes.find((option) => !soldOutSizes.includes(option)) ?? "");
  const [quantity, setQuantity] = useState(1);

  const inStock = product.stock > 0;
  const onSale = product.previousPrice !== undefined && product.previousPrice > product.price;
  const needsSize = sizes.length > 0 && size === "";
  const maxQuantity = Math.min(product.stock, MAX_PER_ORDER);

  return (
    <Box id="buy-box" aria-label="Buy">
      <Stack $gap="lg">
        {onSale && <DealBadge endsAt={DEAL_ENDS_AT} />}
        <ProductTitle product={product} />
        <PriceBlock>
          <PriceBadge price={product.price} previousPrice={product.previousPrice} />
          <Price price={product.price} previousPrice={product.previousPrice} size="lg" />
          <ClubPrice price={product.price} />
          <VatNote>Incl. VAT</VatNote>
          <ShippingNote price={product.price} />
          <PriceHistoryHint product={product} />
          <Instalments total={product.price * quantity} />
          <LoyaltyPoints amount={product.price * quantity} />
        </PriceBlock>
        <StaffPick productSlug={product.slug} />
        <KeySpecs product={product} max={3} />
        <UsageTags activities={details.usage} season={stats.season} />
      </Stack>

      <Choices>
        {product.colors.length > 0 && (
          <ColorPicker colors={product.colors} value={color} onChange={setColor} />
        )}
        {sizes.length > 0 && (
          <SizePicker
            product={product}
            sizes={sizes}
            soldOut={soldOutSizes}
            value={size}
            onChange={setSize}
            chart={details.sizeChart}
          />
        )}
      </Choices>

      <Purchase>
        <StockLevel stock={product.stock} sizes={sizes} />
        <PurchaseRow>
          {inStock && (
            <QuantityStepper value={quantity} min={1} max={maxQuantity} onChange={setQuantity} />
          )}
          <AddToCartButton
            product={product}
            color={color}
            quantity={quantity}
            disabled={!inStock || needsSize}
          />
        </PurchaseRow>
        {inStock && <DeliveryBadge deliveryDays={product.deliveryDays} />}
        <DeliveryOptionsSummary product={product} />
        <StoreAvailability productSlug={product.slug} compact />
        <TradeInHint product={product} />
        <WarrantyBadge years={details.warrantyYears} />
        <ReturnWindow days={30} />
      </Purchase>

      <ServiceAddons productSlug={product.slug} compact />
      <WishlistShareRow product={product} />
      <HighlightList items={details.highlights} material={details.materials[0]?.name} />
      <ReturnPolicyNote compact />
    </Box>
  );
}

const Box = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};

  ${breakpoints.lg} {
    padding: ${spacing.xl};
    border: 1px solid ${colors.border};
    border-radius: ${radius.lg};
    background: ${colors.surface};
  }
`;

const PriceBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

const VatNote = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Choices = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.lg};
  border-block: 1px solid ${colors.border};

  &:empty {
    display: none;
  }
`;

const Purchase = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  font-size: ${fontSize.sm};
`;

const PurchaseRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};

  & > :last-child {
    flex: 1;
  }
`;
