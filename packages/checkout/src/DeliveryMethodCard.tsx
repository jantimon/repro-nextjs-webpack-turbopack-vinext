import { css, styled } from "@yak/react";
import { DeliveryDateNote } from "@example/cart";
import { formatPrice } from "@example/data";
import {
  colors,
  fontSize,
  fontWeight,
  motion,
  radius,
  spacing,
  visuallyHidden,
} from "@example/theme";
import type { DeliveryMethod } from "./checkoutData";

type DeliveryMethodCardProps = {
  method: DeliveryMethod;
  price: number;
  selected: boolean;
  onSelect: () => void;
};

export function DeliveryMethodCard({ method, price, selected, onSelect }: DeliveryMethodCardProps) {
  return (
    <Card $selected={selected}>
      <input type="radio" name="delivery-method" checked={selected} onChange={onSelect} />
      <Mark aria-hidden="true" $selected={selected}>
        {method.mark}
      </Mark>
      <span>
        <strong>{method.name}</strong>
        <small>{method.description}</small>
        {method.id !== "pickup" && <DeliveryDateNote deliveryDays={method.deliveryDays} inStock />}
      </span>
      <b>{price === 0 ? "Free" : formatPrice(price)}</b>
    </Card>
  );
}

const Card = styled.label<{ $selected: boolean }>`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  border: 1px solid ${({ $selected }) => ($selected ? colors.primary : colors.border)};
  border-radius: ${radius.md};
  cursor: pointer;
  transition: border-color ${motion.fast};

  & > input {
    ${visuallyHidden};
  }

  & > input:focus-visible ~ span:first-of-type {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }

  & small {
    display: block;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  & > b {
    font-weight: ${fontWeight.bold};
    font-variant-numeric: tabular-nums;
  }

  ${({ $selected }) =>
    $selected &&
    css`
      background: ${colors.primarySubtle};
      box-shadow: inset 0 0 0 1px ${colors.primary};
    `}
`;

const Mark = styled.span<{ $selected: boolean }>`
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: ${radius.pill};
  background: ${({ $selected }) => ($selected ? colors.primary : colors.surfaceRaised)};
  color: ${({ $selected }) => ($selected ? colors.textInverse : colors.textMuted)};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  text-transform: uppercase;
`;
