import { styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { CategoryTile } from "./CategoryTile";

type CategoryTilesProps = {
  tiles: { id: string; title: string; href: string; categoryId: CategoryId }[];
  columns?: 3 | 4 | 6;
};

export function CategoryTiles({ tiles, columns = 4 }: CategoryTilesProps) {
  return (
    <List $columns={columns}>
      {tiles.map((tile) => (
        <li key={tile.id}>
          <CategoryTile title={tile.title} href={tile.href} categoryId={tile.categoryId} />
        </li>
      ))}
    </List>
  );
}

const List = styled.ul<{ $columns: 3 | 4 | 6 }>`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm};

  ${breakpoints.md} {
    grid-template-columns: repeat(${({ $columns }) => Math.min($columns, 4)}, minmax(0, 1fr));
    gap: ${spacing.md};
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  }
`;
