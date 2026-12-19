import Link from "next/link";
import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { Price, ProductImage } from "@example/product";
import { breakpoints, colors, focusRing, fontSize, radius, spacing, surface } from "@example/theme";
import { formatDate, getOrderTotal, type Order } from "./accountData";
import { OrderStatusBadge } from "./OrderStatusBadge";

const maxThumbnails = 3;

export function OrderRow({ order }: { order: Order }) {
  const itemCount = order.lines.reduce((sum, line) => sum + line.quantity, 0);
  const shown = order.lines.slice(0, maxThumbnails);
  const hidden = order.lines.length - shown.length;

  return (
    <Row href={`/account/orders/${order.id}`}>
      <Meta>
        <strong>Order {order.number}</strong>
        <span>
          {formatDate(order.placedAt)} · {pluralize(itemCount, "item", "items")}
        </span>
        <OrderStatusBadge status={order.status} />
      </Meta>
      <Thumbs $count={shown.length} aria-hidden="true">
        {shown.map((line) => (
          <li key={line.productSlug}>
            <ProductImage category={line.category} name={line.name} />
          </li>
        ))}
        {hidden > 0 && <li>+{hidden}</li>}
      </Thumbs>
      <Price price={getOrderTotal(order)} />
    </Row>
  );
}

const Row = styled(Link)`
  ${focusRing};
  ${surface};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${spacing.md};
  align-items: center;
  padding: ${spacing.md};
  color: ${colors.text};
  text-decoration: none;

  &:hover {
    border-color: ${colors.borderStrong};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) auto 120px;
    padding: ${spacing.lg};
  }
`;

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.xxs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  strong {
    color: ${colors.text};
  }
`;

const Thumbs = styled.ul<{ $count: number }>`
  display: none;
  grid-template-columns: repeat(${({ $count }) => $count}, 48px) auto;
  gap: ${spacing.xs};
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    overflow: hidden;
    border-radius: ${radius.sm};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    display: grid;
  }
`;
