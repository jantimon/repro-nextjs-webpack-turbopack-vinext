import Link from "next/link";
import { styled } from "@yak/react";
import { ProductImage } from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineClamp2,
  spacing,
} from "@example/theme";
import { Notice } from "@example/ui";
import { CartLineActions } from "./CartLineActions";
import { CartLinePrice } from "./CartLinePrice";
import { DeliveryDateNote } from "./DeliveryDateNote";
import type { CartItem } from "./serviceData";
import { ServiceAddons } from "./ServiceAddons";
import { StoreAvailability } from "./StoreAvailability";

type CartLineItemProps = { item: CartItem };

function stockNotice(stock: number, quantity: number) {
  if (stock === 0) {
    return {
      tone: "danger" as const,
      title: "Sold out",
      text: "This item is out of stock. Remove it or save it for later to continue.",
    };
  }
  if (quantity > stock) {
    return {
      tone: "warning" as const,
      title: `Only ${stock} available`,
      text: `We can ship ${stock} now; the rest follows when we restock.`,
    };
  }
  return null;
}

export function CartLineItem({ item }: CartLineItemProps) {
  const { product, quantity, color } = item;
  const inStock = product.stock > 0;
  const notice = stockNotice(product.stock, quantity);
  const isNew = product.tags.includes("new");

  return (
    <Item>
      <div>
        <ProductImage category={product.category} name={product.name} />
      </div>
      <Details>
        <Meta>
          {product.brand}
          {isNew && " · New"}
        </Meta>
        <Name href={`/product/${product.slug}`}>{product.name}</Name>
        <Meta>
          Colour: {color}
          {product.colors.length > 1 &&
            ` (also in ${product.colors.filter((entry) => entry !== color).join(", ")})`}
        </Meta>
        <DeliveryDateNote deliveryDays={product.deliveryDays} inStock={inStock} />
        <StoreAvailability productSlug={product.slug} compact />
        {notice && (
          <Notice tone={notice.tone} title={notice.title}>
            {notice.text}
          </Notice>
        )}
        <ServiceAddons productSlug={product.slug} compact />
        <CartLineActions productSlug={product.slug} quantity={quantity} stock={product.stock} />
      </Details>
      <CartLinePrice
        unitPrice={product.price}
        quantity={quantity}
        previousPrice={product.previousPrice}
      />
    </Item>
  );
}

const Item = styled.li`
  display: grid;
  grid-template-columns: 88px 1fr;
  grid-template-areas:
    "thumb details"
    "thumb price";
  gap: ${spacing.md};
  padding-block: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  &:last-child {
    border-bottom: 0;
  }

  & > :first-child {
    grid-area: thumb;
  }

  & > :last-child {
    grid-area: price;
  }

  ${breakpoints.md} {
    grid-template-columns: 120px 1fr auto;
    grid-template-areas: "thumb details price";
    gap: ${spacing.lg};

    & > :last-child {
      text-align: right;
    }
  }
`;

const Details = styled.div`
  grid-area: details;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.sm};
  min-width: 0;
`;

const Name = styled(Link)`
  ${lineClamp2};
  ${focusRing};
  color: ${colors.text};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  ${breakpoints.md} {
    font-size: ${fontSize.lg};
  }
`;

const Meta = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
