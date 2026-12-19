import { styled } from "@yak/react";
import { categories, searchProducts } from "@example/data";
import { CategoryTiles } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing, visuallyHidden } from "@example/theme";

type SearchCategoryHitsProps = { query: string; limit?: number };

export function SearchCategoryHits({ query, limit = 4 }: SearchCategoryHitsProps) {
  const text = query.trim().toLowerCase();
  const productCategories = new Set(searchProducts(query).map((product) => product.category));
  const matches = categories.filter(
    (category) =>
      productCategories.has(category.id) ||
      category.name.toLowerCase().includes(text) ||
      category.subcategories.some((subcategory) => subcategory.toLowerCase().includes(text)),
  );
  if (!text || matches.length === 0) {
    return null;
  }

  const tiles = matches.slice(0, limit).map((category) => ({
    id: category.id,
    title: category.name,
    href: `/list/${category.id}`,
    categoryId: category.id,
  }));

  return (
    <section aria-labelledby="category-hits">
      <Title id="category-hits">Matching categories</Title>
      <CategoryTiles tiles={tiles} columns={tiles.length > 3 ? 4 : 3} />
    </section>
  );
}

// Phones see the tiles only; the heading is for screen readers there.
const Title = styled.h2`
  ${visuallyHidden};

  ${breakpoints.md} {
    position: static;
    width: auto;
    height: auto;
    margin-bottom: ${spacing.md};
    clip-path: none;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;
