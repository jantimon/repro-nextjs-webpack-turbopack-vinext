import Link from "next/link";
import { css, styled } from "@yak/react";
import { getProduct } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { Button, Dialog } from "@example/ui";
import { AccessoryHint } from "./AccessoryHint";
import { AddedToCartSummary } from "./AddedToCartSummary";
import { getAccessoryFor } from "./serviceData";

type AddedToCartDialogProps = {
  productSlug: string;
  open: boolean;
  onClose: () => void;
};

export function AddedToCartDialog({ productSlug, open, onClose }: AddedToCartDialogProps) {
  const product = getProduct(productSlug);
  if (!product) {
    return null;
  }
  const hasAccessory = getAccessoryFor(product) !== undefined;

  return (
    <Dialog open={open} onClose={onClose} title="Added to your cart" size="md">
      <AddedToCartSummary product={product} />
      <Body $spaced={hasAccessory}>
        <AccessoryHint product={product} />
      </Body>
      <Actions>
        <Button variant="secondary" onClick={onClose}>
          Continue shopping
        </Button>
        <Link href="/cart" onClick={onClose}>
          Go to cart
        </Link>
      </Actions>
    </Dialog>
  );
}

const Body = styled.div<{ $spaced: boolean }>`
  ${({ $spaced }) =>
    $spaced &&
    css`
      margin-block: ${spacing.lg};
    `}
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column-reverse;
  align-items: stretch;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
  text-align: center;

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
  }
`;
