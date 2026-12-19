import { styled } from "@yak/react";
import { useCart } from "@example/data";
import { spacing, surface } from "@example/theme";
import { CartLineItem } from "./CartLineItem";
import { getCartItems } from "./serviceData";

export function CartLineList() {
  const { lines } = useCart();
  const items = getCartItems(lines);

  return (
    <List aria-label="Products in your cart">
      {items.map((item) => (
        <CartLineItem key={item.productSlug} item={item} />
      ))}
    </List>
  );
}

const List = styled.ul`
  ${surface};
  display: flex;
  flex-direction: column;
  padding-inline: ${spacing.lg};
`;
