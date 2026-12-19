import { styled } from "@yak/react";
import { type Category, type CategoryId, pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { Icon } from "@example/ui";

type CategoryHeroProps = { category: Category; productCount: number };

export function CategoryHero({ category, productCount }: CategoryHeroProps) {
  return (
    <Band $categoryId={category.id}>
      <div>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </div>
      <Facts>
        <li>
          <Icon name="mountain" size={18} />
          {pluralize(productCount, "product", "products")}
        </li>
        <li>
          <Icon name="truck" size={18} />
          Free delivery from €50
        </li>
        <li>
          <Icon name="store" size={18} />
          Try on in three stores
        </li>
      </Facts>
    </Band>
  );
}

const Band = styled.header<{ $categoryId: CategoryId }>`
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${({ $categoryId }) => `var(--category-${$categoryId})`};
  color: ${colors.text};
  line-height: ${lineHeight.normal};

  & h1 {
    margin-bottom: ${spacing.sm};
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    align-items: end;
    padding: ${spacing.xxl};

    & h1 {
      font-size: ${fontSize.display};
    }
  }
`;

const Facts = styled.ul`
  ${surface};
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.md};
  font-size: ${fontSize.sm};

  & li {
    display: flex;
    align-items: center;
    gap: ${spacing.sm};
  }
`;
