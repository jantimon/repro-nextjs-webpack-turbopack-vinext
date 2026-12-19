import { css, styled } from "@yak/react";
import { LazyMiniCart } from "@example/cart";
import { useCart } from "@example/data";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";

export function CartButton() {
  const { itemCount, isMiniCartOpen, openMiniCart, closeMiniCart } = useCart();
  const label =
    itemCount === 0 ? "Cart, empty" : `Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  return (
    <>
      <Trigger
        type="button"
        onClick={openMiniCart}
        aria-label={label}
        aria-haspopup="dialog"
        $open={isMiniCartOpen}
      >
        <Icon name="cart" />
        {itemCount > 0 && <Count>{itemCount > 99 ? "99+" : itemCount}</Count>}
      </Trigger>
      {isMiniCartOpen && <LazyMiniCart onClose={closeMiniCart} />}
    </>
  );
}

const Trigger = styled.button<{ $open: boolean }>`
  ${resetButton};
  ${focusRing};
  position: relative;
  display: inline-flex;
  padding: ${spacing.sm};
  border-radius: ${radius.pill};
  color: ${({ $open }) => ($open ? colors.primary : colors.text)};

  ${({ $open }) =>
    $open &&
    css`
      background: ${colors.primarySubtle};
    `}
`;

const Count = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  min-width: 18px;
  padding: 0 ${spacing.xs};
  border-radius: ${radius.pill};
  background: ${colors.accent};
  color: ${colors.textInverse};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  line-height: 18px;
  text-align: center;
`;
