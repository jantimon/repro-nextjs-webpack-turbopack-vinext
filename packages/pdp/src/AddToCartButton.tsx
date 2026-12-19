import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { type Product, useCart } from "@example/data";
import { AddToCartFeedback } from "@example/cart";
import { breakpoints, focusRing, motion } from "@example/theme";
import { Button, Icon } from "@example/ui";

type AddToCartButtonProps = {
  product: Product;
  color: string;
  quantity?: number;
  disabled?: boolean;
};

const ADDED_STATE_MS = 2500;

export function AddToCartButton({
  product,
  color,
  quantity = 1,
  disabled = false,
}: AddToCartButtonProps) {
  const { lines, addToCart, setQuantity } = useCart();
  const [added, setAdded] = useState(false);
  const [feedbackSlug, setFeedbackSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!added) {
      return;
    }
    const timer = window.setTimeout(() => setAdded(false), ADDED_STATE_MS);
    return () => window.clearTimeout(timer);
  }, [added]);

  function add() {
    const inCart = lines.find((line) => line.productSlug === product.slug)?.quantity ?? 0;
    addToCart(product.slug, color);
    if (quantity > 1) {
      setQuantity(product.slug, inCart + quantity);
    }
    setAdded(true);
    setFeedbackSlug(product.slug);
  }

  const label = product.stock === 0 ? "Sold out" : added ? "Added to cart" : "Add to cart";

  return (
    <Slot $added={added}>
      <Button
        size="lg"
        fullWidth
        disabled={disabled}
        aria-live="polite"
        icon={<Icon name={added ? "check" : "cart"} />}
        onClick={add}
      >
        {label}
      </Button>
      <AddToCartFeedback productSlug={feedbackSlug} onClose={() => setFeedbackSlug(null)} />
    </Slot>
  );
}

const Slot = styled.div<{ $added: boolean }>`
  display: flex;
  min-width: 0;

  & > button {
    ${focusRing};
    transition: transform ${motion.fast};
  }

  ${({ $added }) =>
    $added &&
    css`
      & > button {
        transform: scale(0.98);
      }
    `}

  ${breakpoints.reducedMotion} {
    & > button {
      transition: none;
    }
  }
`;
