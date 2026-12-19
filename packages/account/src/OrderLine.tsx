import Link from "next/link";
import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import {
  BrandName,
  ColorName,
  Price,
  ProductCode,
  ProductImage,
  QuickAddButton,
  ReturnWindow,
  VariantSummary,
} from "@example/product";
import { breakpoints, colors, focusRing, fontSize, fontWeight, spacing } from "@example/theme";
import type { OrderItem } from "./accountData";

type OrderLineProps = {
  line: OrderItem;
  returnDaysLeft?: number;
};

export function OrderLine({ line, returnDaysLeft }: OrderLineProps) {
  return (
    <Row>
      <ProductImage category={line.category} name={line.name} />
      <Info>
        <BrandName brand={line.brand} />
        <NameLink href={`/product/${line.productSlug}`}>{line.name}</NameLink>
        {line.size ? (
          <VariantSummary color={line.color} size={line.size} />
        ) : (
          <ColorName color={line.color} />
        )}
        <ProductCode code={line.code} />
        <span>Quantity: {line.quantity}</span>
        {returnDaysLeft !== undefined && <ReturnWindow days={returnDaysLeft} />}
      </Info>
      <div>
        <Price price={line.price * line.quantity} />
        {line.quantity > 1 && (
          <span>
            {line.quantity} × {formatPrice(line.price)}
          </span>
        )}
        <QuickAddButton productSlug={line.productSlug} color={line.color} />
      </div>
    </Row>
  );
}

const Row = styled.li`
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: ${spacing.md};
  padding-block: ${spacing.md};
  border-bottom: 1px solid ${colors.border};

  & > div:last-child {
    grid-column: 2;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${spacing.xs};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ${breakpoints.md} {
    grid-template-columns: 96px minmax(0, 1fr) auto;
    gap: ${spacing.lg};

    & > div:last-child {
      grid-column: auto;
      align-items: flex-end;
    }
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  min-width: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const NameLink = styled(Link)`
  ${focusRing};
  color: ${colors.text};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
