import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { getProduct } from "@example/data";
import { spacing } from "@example/theme";
import { Toast } from "@example/ui";
import { AddedToCartDialog } from "./AddedToCartDialog";

type AddToCartFeedbackProps = { productSlug: string | null; onClose: () => void };

export function AddToCartFeedback({ productSlug, onClose }: AddToCartFeedbackProps) {
  const router = useRouter();
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    setIsWide(query.matches);
    const update = (event: MediaQueryListEvent) => setIsWide(event.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const product = productSlug ? getProduct(productSlug) : undefined;
  if (!product) {
    return null;
  }

  if (isWide) {
    return <AddedToCartDialog productSlug={product.slug} open onClose={onClose} />;
  }

  return (
    <ToastSlot>
      <Toast
        message={`${product.name} is in your cart`}
        action={{ label: "View cart", onClick: () => void router.push("/cart") }}
        onClose={onClose}
      />
    </ToastSlot>
  );
}

const ToastSlot = styled.div`
  position: fixed;
  inset-inline: ${spacing.md};
  bottom: ${spacing.md};
`;
