import { styled } from "@yak/react";
import { categories } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { Chip, ScrollArea } from "@example/ui";
import { getDealProducts } from "./campaignContent";

type DealCategoryChipsProps = { currentCategory?: string };

export function DealCategoryChips({ currentCategory }: DealCategoryChipsProps) {
  const withDeals = categories
    .map((category) => ({ category, count: getDealProducts(category.id).length }))
    .filter((entry) => entry.count > 0);

  return (
    <ScrollArea label="Deals by category">
      <Chips>
        <li>
          <Chip selected={!currentCategory} href="/deals">
            All deals ({getDealProducts().length})
          </Chip>
        </li>
        {withDeals.map(({ category, count }) => (
          <li key={category.id}>
            <Chip selected={currentCategory === category.id} href={`/list/${category.id}`}>
              {category.name} ({count})
            </Chip>
          </li>
        ))}
      </Chips>
    </ScrollArea>
  );
}

const Chips = styled.ul`
  display: flex;
  gap: ${spacing.sm};
  padding-block: ${spacing.sm};
  list-style: none;
  white-space: nowrap;

  ${breakpoints.md} {
    flex-wrap: wrap;
    gap: ${spacing.md};
  }
`;
