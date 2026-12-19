import { styled } from "@yak/react";
import { formatPrice, pluralize, useCart } from "@example/data";
import { LoyaltyPoints, Price } from "@example/product";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";
import { Button } from "@example/ui";
import { getPriceDrop, getSavedDetails, getSavedProducts } from "./wishlistData";

type WishlistSummaryProps = { productSlugs: string[] };

export function WishlistSummary({ productSlugs }: WishlistSummaryProps) {
  const { addToCart, openMiniCart } = useCart();
  const items = getSavedProducts(productSlugs);
  const available = items.filter((product) => product.stock > 0);
  const total = available.reduce((sum, product) => sum + product.price, 0);
  const saved = items.reduce((sum, product) => sum + getPriceDrop(product), 0);

  function addAll() {
    available.forEach((product) => addToCart(product.slug, getSavedDetails(product).color));
    openMiniCart();
  }

  return (
    <Box aria-label="Wishlist total">
      <Row>
        <span>Total for {pluralize(available.length, "available item", "available items")}</span>
        <Price price={total} size="lg" />
      </Row>
      {saved > 0 && <p>{formatPrice(saved)} cheaper than when you saved them</p>}
      <LoyaltyPoints amount={total} />
      <Button fullWidth disabled={available.length === 0} onClick={addAll}>
        Add all to cart
      </Button>
    </Box>
  );
}

const Box = styled.section`
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  > p {
    margin: 0;
    color: ${colors.sale};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    max-width: 380px;
    margin-left: auto;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.md};
`;
