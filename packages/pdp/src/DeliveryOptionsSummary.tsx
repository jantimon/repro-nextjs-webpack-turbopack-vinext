import { css, styled } from "@yak/react";
import type { Product } from "@example/data";
import { DeliveryDateNote, PickupNote } from "@example/cart";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { getPickupStore, getProductExtras } from "./productExtras";
import { RentalOption } from "./RentalOption";

type DeliveryOptionsSummaryProps = { product: Product };

const FREE_DELIVERY_FROM = 5000;

export function DeliveryOptionsSummary({ product }: DeliveryOptionsSummaryProps) {
  const inStock = product.stock > 0;
  const store = getPickupStore(product);
  const { rentPerDay } = getProductExtras(product);
  const freeDelivery = product.price >= FREE_DELIVERY_FROM;

  return (
    <Options aria-label="Delivery and pick-up">
      <Option>
        <span>Delivery</span>
        <div>
          <DeliveryDateNote deliveryDays={product.deliveryDays} inStock={inStock} />
          <Fee $free={freeDelivery}>{freeDelivery ? "Free delivery" : "Delivery €4.90"}</Fee>
        </div>
      </Option>
      <Option $muted={!store}>
        <span>Pick-up</span>
        <div>
          {store ? <PickupNote store={store} /> : <p>Not available for pick-up right now</p>}
        </div>
      </Option>
      {rentPerDay !== undefined && (
        <Option>
          <span>Rental</span>
          <RentalOption productSlug={product.slug} pricePerDay={rentPerDay} />
        </Option>
      )}
    </Options>
  );
}

const Options = styled.ul`
  display: flex;
  flex-direction: column;
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  & > li + li {
    border-top: 1px solid ${colors.border};
  }
`;

const Option = styled.li<{ $muted?: boolean }>`
  display: grid;
  gap: ${spacing.xs};
  padding: ${spacing.md};

  & > span {
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  ${breakpoints.md} {
    grid-template-columns: 96px 1fr;
    gap: ${spacing.md};
  }

  ${({ $muted }) =>
    $muted &&
    css`
      color: ${colors.textMuted};
      background: ${colors.surfaceRaised};
    `}
`;

const Fee = styled.p<{ $free: boolean }>`
  font-size: ${fontSize.xs};
  color: ${({ $free }) => ($free ? colors.success : colors.textMuted)};
`;
