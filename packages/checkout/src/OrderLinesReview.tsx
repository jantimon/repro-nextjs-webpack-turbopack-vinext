import { styled } from "@yak/react";
import { type CartItem, DeliveryDateNote, getCartItems, ReturnPolicyNote } from "@example/cart";
import { useCart } from "@example/data";
import { ReturnWindow } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { SummaryLine } from "./SummaryLine";

type OrderLinesReviewProps = { title?: string };

function groupByDelivery(items: CartItem[]) {
  const groups = new Map<number, CartItem[]>();
  for (const item of items) {
    const days =
      item.product.stock > 0 ? item.product.deliveryDays : item.product.deliveryDays + 10;
    groups.set(days, [...(groups.get(days) ?? []), item]);
  }
  return [...groups.entries()].sort(([first], [second]) => first - second);
}

export function OrderLinesReview({ title = "Your items" }: OrderLinesReviewProps) {
  const { lines } = useCart();
  const groups = groupByDelivery(getCartItems(lines));

  return (
    <Section aria-label={title}>
      <h2>{title}</h2>
      {groups.map(([days, items], index) => (
        <Shipment key={days}>
          <h3>
            {groups.length > 1 ? `Parcel ${index + 1} of ${groups.length}` : "One parcel"}
            <DeliveryDateNote deliveryDays={days} inStock />
          </h3>
          <ul>
            {items.map((item) => (
              <SummaryLine
                key={item.productSlug}
                product={item.product}
                quantity={item.quantity}
                color={item.color}
              />
            ))}
          </ul>
        </Shipment>
      ))}
      <ReturnWindow days={30} />
      <ReturnPolicyNote />
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  & > h2 {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;

const Shipment = styled.div`
  & > h3 {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: ${spacing.sm};
    margin: 0 0 ${spacing.md};
    font-size: ${fontSize.md};
  }

  & > ul {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: ${spacing.md};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ${breakpoints.md} {
    & > ul {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: ${spacing.xl};
    }
  }
`;
