import { css, styled } from "@yak/react";
import { useCart } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { QuantityStepper, Select } from "@example/ui";
import { RemoveLineButton } from "./RemoveLineButton";
import { SaveForLaterButton } from "./SaveForLaterButton";

type CartLineActionsProps = {
  productSlug: string;
  quantity: number;
  stock: number;
};

const maxPerOrder = 10;

export function CartLineActions({ productSlug, quantity, stock }: CartLineActionsProps) {
  const { setQuantity } = useCart();
  const max = Math.min(Math.max(stock, quantity), maxPerOrder);
  const options = Array.from({ length: max }, (_, index) => ({
    value: String(index + 1),
    label: String(index + 1),
  }));

  return (
    <Actions $soldOut={stock === 0}>
      <div data-control="select">
        <Select
          label="Quantity"
          hideLabel
          value={String(quantity)}
          options={options}
          onChange={(value) => setQuantity(productSlug, Number(value))}
        />
      </div>
      <div data-control="stepper">
        <QuantityStepper
          value={quantity}
          min={1}
          max={max}
          onChange={(value) => setQuantity(productSlug, value)}
        />
      </div>
      <SaveForLaterButton productSlug={productSlug} />
      <RemoveLineButton productSlug={productSlug} />
    </Actions>
  );
}

// Phones get a native select, which is easier to hit than small +/− buttons.
const Actions = styled.div<{ $soldOut: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};

  & [data-control="stepper"] {
    display: none;
  }

  ${breakpoints.md} {
    & [data-control="select"] {
      display: none;
    }
    & [data-control="stepper"] {
      display: block;
    }
  }

  ${({ $soldOut }) =>
    $soldOut &&
    css`
      & [data-control] {
        opacity: 0.5;
        pointer-events: none;
      }
    `}
`;
