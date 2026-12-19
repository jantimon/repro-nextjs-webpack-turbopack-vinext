import Link from "next/link";
import { styled } from "@yak/react";
import { categories } from "@example/data";
import { breakpoints, colors, focusRing, fontSize, radius, spacing } from "@example/theme";

type PopularCategoriesProps = { title?: string };

const POPULAR_IDS = ["tents", "backpacks", "clothing", "footwear", "sleeping", "cooking"];

export function PopularCategories({ title = "Popular categories" }: PopularCategoriesProps) {
  const popular = categories.filter((category) => POPULAR_IDS.includes(category.id));

  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <List>
        {popular.map((category) => (
          <li key={category.id}>
            <CategoryLink href={`/list/${category.id}`}>{category.name}</CategoryLink>
          </li>
        ))}
      </List>
    </nav>
  );
}

const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-top: ${spacing.md};

  ${breakpoints.md} {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const CategoryLink = styled(Link)`
  ${focusRing};
  display: block;
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  text-align: center;

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;
