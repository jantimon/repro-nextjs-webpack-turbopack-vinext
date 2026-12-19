import Link from "next/link";
import { styled } from "@yak/react";
import { type CategoryId, getProductsByCategory, pluralize } from "@example/data";
import { BrandLogo } from "@example/product";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";

type TopBrandsInCategoryProps = { categoryId: CategoryId; limit?: number };

export function TopBrandsInCategory({ categoryId, limit = 4 }: TopBrandsInCategoryProps) {
  const products = getProductsByCategory(categoryId);
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.brand, (counts.get(product.brand) ?? 0) + 1);
  }
  const top = [...counts].sort((first, second) => second[1] - first[1]).slice(0, limit);
  if (top.length < 2) {
    return null;
  }

  return (
    <section aria-label="Top brands">
      <Brands>
        {top.map(([brand, count]) => (
          <li key={brand}>
            <Link href={`/search?q=${encodeURIComponent(brand)}&category=${categoryId}`}>
              <BrandLogo brand={brand} size="md" />
              <span>{pluralize(count, "product", "products")}</span>
              <Share $percent={Math.round((count / products.length) * 100)} aria-hidden />
            </Link>
          </li>
        ))}
      </Brands>
    </section>
  );
}

const Brands = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm};

  & a {
    display: grid;
    gap: ${spacing.xs};
    padding: ${spacing.md};
    border: 1px solid ${colors.border};
    border-radius: ${radius.md};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${spacing.md};
  }
`;

const Share = styled.span<{ $percent: number }>`
  height: 4px;
  border-radius: ${radius.pill};
  background: linear-gradient(
    to right,
    ${colors.primary} ${({ $percent }) => $percent}%,
    ${colors.border} ${({ $percent }) => $percent}%
  );
`;
