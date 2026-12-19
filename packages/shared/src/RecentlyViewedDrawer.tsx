import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { ProductGrid } from "@example/product";
import { spacing } from "@example/theme";
import { Button, Drawer } from "@example/ui";

type RecentlyViewedDrawerProps = {
  onClose: () => void;
  products: Product[];
  onClear: () => void;
};

export default function RecentlyViewedDrawer({
  onClose,
  products,
  onClear,
}: RecentlyViewedDrawerProps) {
  const count = products.length;
  return (
    <Drawer
      open
      onClose={onClose}
      title={`Recently viewed (${count})`}
      footer={
        <Footer>
          <Button
            variant="secondary"
            disabled={count === 0}
            onClick={() => {
              onClear();
              onClose();
            }}
          >
            Clear list
          </Button>
          <Button onClick={onClose}>Done</Button>
        </Footer>
      }
    >
      {count === 0 ? (
        <p>You have not looked at any products yet.</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </Drawer>
  );
}

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.sm};
`;
