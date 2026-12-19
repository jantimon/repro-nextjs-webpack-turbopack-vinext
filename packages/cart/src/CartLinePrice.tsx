import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight } from "@example/theme";

type CartLinePriceProps = {
  unitPrice: number;
  quantity: number;
  previousPrice?: number;
};

export function CartLinePrice({ unitPrice, quantity, previousPrice }: CartLinePriceProps) {
  const onSale = previousPrice !== undefined && previousPrice > unitPrice;
  const saving = onSale ? (previousPrice - unitPrice) * quantity : 0;

  return (
    <div>
      <Total $onSale={onSale}>{formatPrice(unitPrice * quantity)}</Total>
      {quantity > 1 && <Unit>{formatPrice(unitPrice)} each</Unit>}
      {saving > 0 && <Unit>You save {formatPrice(saving)}</Unit>}
    </div>
  );
}

const Total = styled.p<{ $onSale: boolean }>`
  color: ${({ $onSale }) => ($onSale ? colors.sale : colors.text)};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};
  font-variant-numeric: tabular-nums;
`;

const Unit = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
