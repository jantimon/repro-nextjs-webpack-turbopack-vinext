import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { formatPrice, getProduct, type Product, useCart } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button } from "@example/ui";
import { readSavedForLater, writeSavedForLater } from "./savedForLaterStorage";

export function SavedForLater() {
  const { lines, addToCart, closeMiniCart } = useCart();
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  // Saving a line removes it from the cart, so read the list again whenever the cart changes.
  useEffect(() => {
    setSavedSlugs(readSavedForLater());
  }, [lines]);

  const products = savedSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);

  if (products.length === 0) {
    return null;
  }

  const update = (next: string[]) => {
    writeSavedForLater(next);
    setSavedSlugs(next);
  };

  const moveToCart = (product: Product) => {
    addToCart(product.slug, product.colors[0] ?? "");
    closeMiniCart();
    update(savedSlugs.filter((slug) => slug !== product.slug));
  };

  return (
    <section aria-labelledby="saved-title">
      <h2 id="saved-title">Saved for later ({products.length})</h2>
      <Grid>
        {products.map((product) => (
          <Item key={product.slug}>
            <strong>{product.name}</strong>
            <span>
              {product.brand} · {formatPrice(product.price)}
            </span>
            {product.stock === 0 && <span>Currently out of stock</span>}
            <Button
              size="sm"
              variant="secondary"
              disabled={product.stock === 0}
              onClick={() => moveToCart(product)}
            >
              Move to cart
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => update(savedSlugs.filter((slug) => slug !== product.slug))}
            >
              Delete
            </Button>
          </Item>
        ))}
      </Grid>
    </section>
  );
}

const Grid = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const Item = styled.li`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.xs};
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  font-size: ${fontSize.sm};

  & strong {
    font-weight: ${fontWeight.bold};
  }

  & span {
    color: ${colors.textMuted};
  }
`;
