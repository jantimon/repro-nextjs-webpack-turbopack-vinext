import { styled } from "@yak/react";
import type { Category } from "@example/data";
import { CategoryTiles } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing, visuallyHidden } from "@example/theme";

type SubcategoryNavProps = { category: Category };

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function SubcategoryNav({ category }: SubcategoryNavProps) {
  const tiles = category.subcategories.map((subcategory) => ({
    id: slugify(subcategory),
    title: subcategory,
    href: `/list/${category.id}?type=${encodeURIComponent(subcategory)}`,
    categoryId: category.id,
  }));

  return (
    <nav aria-labelledby="subcategories">
      <Title id="subcategories">Shop by type</Title>
      <CategoryTiles tiles={tiles} columns={tiles.length > 4 ? 6 : 4} />
    </nav>
  );
}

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
