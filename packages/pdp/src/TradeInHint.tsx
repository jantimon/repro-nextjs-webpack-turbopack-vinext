import Link from "next/link";
import { styled } from "@yak/react";
import { type Product, formatPrice } from "@example/data";
import { colors, focusRing, fontSize, radius, spacing } from "@example/theme";
import { getProductExtras } from "./productExtras";

export function TradeInHint({ product }: { product: Product }) {
  const { tradeInVoucher } = getProductExtras(product);
  if (!tradeInVoucher) {
    return null;
  }
  return (
    <Hint href="/help/returns">
      Trade in your old {product.subcategory.toLowerCase()} and get a {formatPrice(tradeInVoucher)}{" "}
      voucher for this one.
    </Hint>
  );
}

const Hint = styled(Link)`
  ${focusRing};
  display: block;
  padding: ${spacing.sm} ${spacing.md};
  border: 1px dashed ${colors.borderStrong};
  border-radius: ${radius.md};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  text-decoration: none;

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;
