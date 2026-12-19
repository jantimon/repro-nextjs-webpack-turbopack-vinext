import { styled } from "@yak/react";
import { products, useCart } from "@example/data";
import { PopularCategories, ProductCarousel } from "@example/product";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Drawer, EmptyState } from "@example/ui";
import { FreeShippingProgress } from "./FreeShippingProgress";
import { MiniCartFooter } from "./MiniCartFooter";
import { MiniCartLine } from "./MiniCartLine";
import { getCartItems } from "./serviceData";

export default function MiniCart({ onClose }: { onClose: () => void }) {
  const { lines, itemCount } = useCart();
  const items = getCartItems(lines);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const categoriesInCart = new Set(items.map((item) => item.product.category));
  const crossSell = products
    .filter((product) => categoriesInCart.has(product.category))
    .filter((product) => !lines.some((line) => line.productSlug === product.slug))
    .slice(0, 6);

  if (items.length === 0) {
    return (
      <Drawer open onClose={onClose} title="Your cart">
        <EmptyState illustration="bag" title="Your cart is empty">
          Tents, packs and boots are waiting for you.
        </EmptyState>
        <PopularCategories />
      </Drawer>
    );
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={`Your cart (${itemCount})`}
      footer={<MiniCartFooter subtotal={subtotal} itemCount={itemCount} onNavigate={onClose} />}
    >
      <FreeShippingProgress subtotal={subtotal} />
      <Lines $count={items.length}>
        {items.map((item) => (
          <MiniCartLine key={item.productSlug} item={item} />
        ))}
      </Lines>
      {crossSell.length > 0 && (
        <CrossSell>
          <ProductCarousel title="Goes well with your cart" products={crossSell} />
        </CrossSell>
      )}
      <Legal>Prices include VAT. Items in your cart are not reserved.</Legal>
    </Drawer>
  );
}

const Lines = styled.ul<{ $count: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $count }) => ($count > 4 ? spacing.md : spacing.lg)};
  margin-block: ${spacing.lg};
`;

const CrossSell = styled.div`
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.border};

  ${breakpoints.md} {
    padding-top: ${spacing.xl};
  }
`;

const Legal = styled.p`
  margin-top: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
