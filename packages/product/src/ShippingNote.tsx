import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight } from "@example/theme";

const FREE_DELIVERY_FROM = 5000;
const DELIVERY_FEE = 490;

type ShippingNoteProps = { price: number };

export function ShippingNote({ price }: ShippingNoteProps) {
  const free = price >= FREE_DELIVERY_FROM;
  return (
    <Note $free={free}>
      {free
        ? "Free delivery"
        : `Delivery ${formatPrice(DELIVERY_FEE)}, free from ${formatPrice(FREE_DELIVERY_FROM)}`}
    </Note>
  );
}

const Note = styled.p<{ $free: boolean }>`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  ${({ $free }) =>
    $free &&
    css`
      color: ${colors.success};
      font-weight: ${fontWeight.bold};
    `}
`;
