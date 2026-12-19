import { styled } from "@yak/react";
import { type Brand, categories, products } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { CategoryTiles } from "@example/product";

type BrandCategoryLinksProps = { brand: Brand };

export function BrandCategoryLinks({ brand }: BrandCategoryLinksProps) {
  const brandProducts = products.filter((product) => product.brand === brand.name);
  const tiles = categories
    .filter((category) => brandProducts.some((product) => product.category === category.id))
    .map((category) => ({
      id: category.id,
      title: `${brand.name} ${category.name.toLowerCase()}`,
      href: `/list/${category.id}?brand=${brand.slug}`,
      categoryId: category.id,
    }));

  if (tiles.length === 0) {
    return null;
  }

  return (
    <Section aria-labelledby="brand-categories-title">
      <h2 id="brand-categories-title">Shop {brand.name} by category</h2>
      <CategoryTiles tiles={tiles} columns={tiles.length > 4 ? 6 : 4} />
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding-block: ${spacing.xl};

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;
