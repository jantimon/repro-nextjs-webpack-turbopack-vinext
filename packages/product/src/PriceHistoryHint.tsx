import { useState } from "react";
import { styled } from "@yak/react";
import { discountPercent, formatPrice, type Product } from "@example/data";
import { colors, fontSize } from "@example/theme";
import { Button } from "@example/ui";
import { LazyPriceAlertDialog } from "./LazyPriceAlertDialog";

type PriceHistoryHintProps = { product: Product };

export function PriceHistoryHint({ product }: PriceHistoryHintProps) {
  const { price, previousPrice } = product;
  const [alertOpen, setAlertOpen] = useState(false);
  if (previousPrice === undefined || previousPrice <= price) {
    return null;
  }

  const saving = previousPrice - price;
  const percent = discountPercent(price, previousPrice);

  return (
    <>
      <Hint>
        Lowest price in the 30 days before this offer: {formatPrice(previousPrice)}. You save{" "}
        {formatPrice(saving)} ({percent}%).
      </Hint>
      <Button variant="ghost" size="sm" onClick={() => setAlertOpen(true)}>
        Set a price alert
      </Button>
      {alertOpen && <LazyPriceAlertDialog product={product} onClose={() => setAlertOpen(false)} />}
    </>
  );
}

const Hint = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
