import { useState } from "react";
import { styled } from "@yak/react";
import { formatPrice, products, useCart } from "@example/data";
import { ProductCarousel } from "@example/product";
import { fontSize, spacing } from "@example/theme";
import { AddToCartFeedback } from "./AddToCartFeedback";

const quickAddLimit = 3000;

export function CartCrossSell() {
  const { lines, addToCart, closeMiniCart } = useCart();
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const inCart = new Set(lines.map((line) => line.productSlug));
  const suggestions = products.filter((product) => !inCart.has(product.slug)).slice(0, 8);
  const quickAdds = suggestions.filter((product) => product.price <= quickAddLimit).slice(0, 3);

  const quickAdd = (productSlug: string, color: string) => {
    addToCart(productSlug, color);
    closeMiniCart();
    setAddedSlug(productSlug);
  };

  return (
    <section>
      <ProductCarousel title="Often added to this cart" products={suggestions} />
      {quickAdds.length > 0 && (
        <QuickAdds aria-label="Quick add">
          {quickAdds.map((product) => (
            <li key={product.slug}>
              <button type="button" onClick={() => quickAdd(product.slug, product.colors[0] ?? "")}>
                + {product.name} ({formatPrice(product.price)})
              </button>
            </li>
          ))}
        </QuickAdds>
      )}
      <AddToCartFeedback productSlug={addedSlug} onClose={() => setAddedSlug(null)} />
    </section>
  );
}

const QuickAdds = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-top: ${spacing.md};
  font-size: ${fontSize.sm};
`;
