import { styled } from "@yak/react";
import { categories } from "@example/data";
import { CategoryTiles } from "@example/product";
import { breakpoints, spacing } from "@example/theme";
import { MegaMenuActivityTabs } from "./MegaMenuActivityTabs";
import { MegaMenuBrandColumn } from "./MegaMenuBrandColumn";
import { MegaMenuColumn } from "./MegaMenuColumn";
import { MegaMenuPromo } from "./MegaMenuPromo";
import type { NavEntry } from "./navigation";

export function MegaMenuPanel({ entry }: { entry: NavEntry }) {
  const relatedTiles = categories
    .filter((category) => category.id !== entry.id)
    .slice(0, 6)
    .map((category) => ({
      id: category.id,
      title: category.name,
      href: `/list/${category.id}`,
      categoryId: category.id,
    }));

  return (
    <Layout>
      <Columns>
        {entry.columns.map((column) => (
          <MegaMenuColumn key={column.title} column={column} />
        ))}
        <MegaMenuBrandColumn brands={entry.brands} />
        <MegaMenuActivityTabs />
      </Columns>
      <MegaMenuPromo categoryId={entry.id} promo={entry.promo} />
      <CategoryTiles tiles={relatedTiles} columns={6} />
    </Layout>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);

    & > :last-child {
      grid-column: 1 / -1;
    }
  }
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${spacing.xl};
  align-content: start;

  ${breakpoints.xl} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;
