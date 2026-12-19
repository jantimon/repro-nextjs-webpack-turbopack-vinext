import { Fragment } from "react";
import { css, styled } from "@yak/react";
import type { Guide, Product } from "@example/data";
import { ProductGrid } from "@example/product";
import { spacing } from "@example/theme";
import type { ListingView } from "./filters";
import { ListingBanner } from "./ListingBanner";
import { ListingSkeleton } from "./ListingSkeleton";
import { ProductListRow } from "./ProductListRow";

type ListingResultsProps = {
  products: Product[];
  view: ListingView;
  pending: boolean;
  bannerGuide?: Guide;
};

const BANNER_AFTER_ROW = 3;

export function ListingResults({ products, view, pending, bannerGuide }: ListingResultsProps) {
  if (pending) {
    return <ListingSkeleton />;
  }
  if (view === "grid") {
    return (
      <Results $view="grid">
        <ProductGrid products={products} />
        {bannerGuide && <ListingBanner guide={bannerGuide} />}
      </Results>
    );
  }
  return (
    <Results $view="list">
      {products.map((product, index) => (
        <Fragment key={product.id}>
          <ProductListRow product={product} />
          {bannerGuide && index === Math.min(BANNER_AFTER_ROW, products.length) - 1 && (
            <ListingBanner guide={bannerGuide} />
          )}
        </Fragment>
      ))}
    </Results>
  );
}

const Results = styled.div<{ $view: ListingView }>`
  display: grid;
  gap: ${spacing.xl};

  ${({ $view }) =>
    $view === "list" &&
    css`
      gap: ${spacing.md};
    `}
`;
