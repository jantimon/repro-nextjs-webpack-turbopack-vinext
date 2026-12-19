import { useState } from "react";
import { css, styled } from "@yak/react";
import { type Product, useCart } from "@example/data";
import { Price } from "@example/product";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Button, Drawer, Select } from "@example/ui";
import { BundleItem } from "./BundleItem";
import { getAccessories, getProductDetails } from "./productDetails";

type BundleDrawerProps = { onClose: () => void; product: Product; discount: number };

const MAX_EXTRAS = 4;

export default function BundleDrawer({ onClose, product, discount }: BundleDrawerProps) {
  const { addToCart } = useCart();
  const candidates = [product, ...getAccessories(product).slice(0, MAX_EXTRAS)];
  const [selected, setSelected] = useState(() => candidates.slice(0, 3).map((item) => item.slug));
  const [sizes, setSizes] = useState<Record<string, string>>({});

  const chosen = candidates.filter((item) => selected.includes(item.slug));
  const subtotal = chosen.reduce((sum, item) => sum + item.price, 0);
  const qualifies = chosen.length >= 3;
  const sized = chosen
    .map((item) => ({ item, options: getProductDetails(item).sizes ?? [] }))
    .filter(({ options }) => options.length > 0);
  const total = qualifies ? Math.round(subtotal * (1 - discount)) : subtotal;

  function toggle(slug: string, checked: boolean) {
    setSelected((current) =>
      checked ? [...current, slug] : current.filter((other) => other !== slug),
    );
  }

  function addAll() {
    chosen.forEach((item) => addToCart(item.slug, item.colors[0] ?? ""));
    onClose();
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title="Change bundle"
      footer={
        <Footer $saving={qualifies}>
          <Price price={total} previousPrice={qualifies ? subtotal : undefined} size="lg" />
          <p>{qualifies ? "Bundle price applied" : "Choose three items for the bundle price"}</p>
          <Button fullWidth disabled={chosen.length === 0} onClick={addAll}>
            Add {chosen.length} to cart
          </Button>
        </Footer>
      }
    >
      <Items>
        {candidates.map((item, index) => (
          <BundleItem
            key={item.slug}
            product={item}
            checked={selected.includes(item.slug)}
            locked={index === 0}
            showPlus={false}
            onChange={(checked) => toggle(item.slug, checked)}
          />
        ))}
      </Items>
      {sized.length > 0 && (
        <Sizes aria-labelledby="bundle-sizes">
          <h3 id="bundle-sizes">Sizes</h3>
          {sized.map(({ item, options }) => (
            <Select
              key={item.slug}
              label={item.name}
              value={sizes[item.slug] ?? options[0] ?? ""}
              options={options.map((size) => ({ value: size, label: size }))}
              onChange={(size) => setSizes((current) => ({ ...current, [item.slug]: size }))}
            />
          ))}
        </Sizes>
      )}
    </Drawer>
  );
}

const Items = styled.ul`
  display: grid;
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Sizes = styled.section`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.xl};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.border};

  & > h3 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;

const Footer = styled.div<{ $saving: boolean }>`
  display: grid;
  gap: ${spacing.sm};

  & > p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $saving }) =>
    $saving &&
    css`
      & > p {
        color: ${colors.sale};
        font-weight: ${fontWeight.bold};
      }
    `}
`;
