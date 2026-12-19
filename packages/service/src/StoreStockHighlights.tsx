import { styled } from "@yak/react";
import { getProduct, type Product } from "@example/data";
import { StockDot } from "@example/cart";
import { ProductCarousel } from "@example/product";
import { spacing } from "@example/theme";
import type { StoreDetails } from "./storeDetails";

type StoreStockHighlightsProps = { store: StoreDetails };

export function StoreStockHighlights({ store }: StoreStockHighlightsProps) {
  const products = store.popularSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);

  if (products.length === 0) {
    return null;
  }

  const lowStock = products.filter((product) => product.stock < 5).length;

  return (
    <section>
      <Summary>
        <StockDot level={lowStock > products.length / 2 ? "low" : "high"} />
        {products.length} favourites in stock at {store.name}, ready to try on today
      </Summary>
      <ProductCarousel title={`Popular in ${store.name}`} products={products} />
    </section>
  );
}

const Summary = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.sm};
`;
