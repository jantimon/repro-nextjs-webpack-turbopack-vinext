import { useState } from "react";
import { styled } from "@yak/react";
import { type Product, formatPrice, useCart } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button } from "@example/ui";
import { BundleItem } from "./BundleItem";
import { LazyBundleDrawer } from "./LazyBundleDrawer";
import { getAccessories } from "./productDetails";

const BUNDLE_DISCOUNT = 0.1;

export function BundleOffer({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const bundle = [product, ...getAccessories(product).slice(0, 2)];
  const [selected, setSelected] = useState(() => bundle.map((item) => item.slug));
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (bundle.length < 2 || product.stock === 0) {
    return null;
  }

  const chosen = bundle.filter((item) => selected.includes(item.slug));
  const subtotal = chosen.reduce((sum, item) => sum + item.price, 0);
  const complete = chosen.length === bundle.length;
  const total = complete ? Math.round(subtotal * (1 - BUNDLE_DISCOUNT)) : subtotal;

  function toggle(slug: string, checked: boolean) {
    setSelected((current) =>
      checked ? [...current, slug] : current.filter((other) => other !== slug),
    );
  }

  return (
    <Offer aria-labelledby="bundle-title">
      <h2 id="bundle-title">Buy together and save 10 %</h2>
      <Items>
        {bundle.map((item, index) => (
          <BundleItem
            key={item.slug}
            product={item}
            checked={selected.includes(item.slug)}
            locked={index === 0}
            showPlus={index > 0}
            onChange={(checked) => toggle(item.slug, checked)}
          />
        ))}
      </Items>
      <Summary>
        <p>
          Total for {chosen.length} {chosen.length === 1 ? "item" : "items"}:{" "}
          <strong>{formatPrice(total)}</strong>
          {complete && <Saving> You save {formatPrice(subtotal - total)}</Saving>}
        </p>
        <Button variant="ghost" aria-haspopup="dialog" onClick={() => setDrawerOpen(true)}>
          Change items
        </Button>
        <Button
          variant="secondary"
          disabled={chosen.length === 0}
          onClick={() => chosen.forEach((item) => addToCart(item.slug, item.colors[0] ?? ""))}
        >
          Add {chosen.length} to cart
        </Button>
      </Summary>
      {drawerOpen && (
        <LazyBundleDrawer
          product={product}
          discount={BUNDLE_DISCOUNT}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </Offer>
  );
}

const Offer = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  margin-block: ${spacing.xxxl};
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};

  & > h2 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;

const Items = styled.ul`
  display: grid;
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  font-size: ${fontSize.md};
`;

const Saving = styled.span`
  color: ${colors.sale};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
`;
