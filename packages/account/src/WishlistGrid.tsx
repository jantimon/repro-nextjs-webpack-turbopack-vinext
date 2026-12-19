import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { getSavedProducts, sortSavedProducts, type WishlistSort } from "./wishlistData";
import { WishlistItem } from "./WishlistItem";

type WishlistGridProps = {
  productSlugs: string[];
  sort: WishlistSort;
  onRemove: (productSlug: string) => void;
};

export function WishlistGrid({ productSlugs, sort, onRemove }: WishlistGridProps) {
  const items = sortSavedProducts(getSavedProducts(productSlugs), sort);

  return (
    <Rows aria-label="Saved products">
      {items.map((product) => (
        <li key={product.slug}>
          <WishlistItem product={product} onRemove={() => onRemove(product.slug)} />
        </li>
      ))}
    </Rows>
  );
}

const Rows = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-block: ${spacing.md};

  ${breakpoints.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.lg};
  }

  ${breakpoints.xl} {
    gap: ${spacing.xl};
  }
`;
