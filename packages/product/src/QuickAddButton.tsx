import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { useCart } from "@example/data";
import { breakpoints, truncate } from "@example/theme";
import { Button, Icon, Spinner } from "@example/ui";

type QuickAddButtonProps = { productSlug: string; color: string };

const ADD_DELAY_MS = 400;

export function QuickAddButton({ productSlug, color }: QuickAddButtonProps) {
  const { addToCart } = useCart();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) {
      return;
    }
    const timer = window.setTimeout(() => {
      addToCart(productSlug, color);
      setPending(false);
    }, ADD_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pending, addToCart, productSlug, color]);

  return (
    <Button
      variant="secondary"
      size="sm"
      fullWidth
      disabled={pending}
      aria-label="Add to cart"
      icon={pending ? <Spinner size={16} label="Adding to cart" /> : <Icon name="cart" size={16} />}
      onClick={() => setPending(true)}
    >
      <Label>Add to cart</Label>
    </Button>
  );
}

const Label = styled.span`
  ${truncate};
  display: none;

  ${breakpoints.sm} {
    display: inline;
  }
`;
