import { styled } from "@yak/react";
import { type Product, products as allProducts } from "@example/data";
import { ProductCarousel } from "@example/product";
import { spacing } from "@example/theme";

type CompareSuggestionsProps = { products: Product[] };

const MAX_SUGGESTIONS = 8;

export function CompareSuggestions({ products }: CompareSuggestionsProps) {
  const compared = new Set(products.map((product) => product.slug));
  const categories = new Set(products.map((product) => product.category));
  const suggestions = allProducts
    .filter((product) => !compared.has(product.slug))
    .filter((product) => categories.size === 0 || categories.has(product.category))
    .sort((first, second) => second.rating - first.rating)
    .slice(0, MAX_SUGGESTIONS);

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <Wrapper>
      <ProductCarousel
        title={categories.size === 0 ? "Popular to compare" : "Similar products to add"}
        products={suggestions}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-block: ${spacing.xl};
`;
