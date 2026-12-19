import { styled } from "@yak/react";
import { type Product, formatWeight, getProductsByCategory } from "@example/data";
import { colors, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";

const MAX_ROWS = 4;

export function WeightComparison({ product }: { product: Product }) {
  const similar = getProductsByCategory(product.category)
    .filter((other) => other.slug !== product.slug)
    .slice(0, MAX_ROWS - 1);
  if (similar.length === 0) {
    return null;
  }

  const rows = [product, ...similar].sort(
    (first, second) => first.weightGrams - second.weightGrams,
  );
  const heaviest = Math.max(...rows.map((row) => row.weightGrams));
  const lighterThan = similar.filter((other) => other.weightGrams > product.weightGrams).length;

  return (
    <Figure>
      <figcaption>
        Weight compared with similar products: lighter than {lighterThan} of {similar.length}
      </figcaption>
      <ul>
        {rows.map((row) => (
          <Row key={row.slug}>
            <span>{row.name}</span>
            <Bar
              $share={row.weightGrams / heaviest}
              $current={row.slug === product.slug}
              aria-hidden
            />
            <span>{formatWeight(row.weightGrams)}</span>
          </Row>
        ))}
      </ul>
    </Figure>
  );
}

const Figure = styled.figure`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-bottom: ${spacing.xl};

  & > figcaption {
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }

  & > ul {
    display: flex;
    flex-direction: column;
    gap: ${spacing.sm};
  }
`;

const Row = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 10rem) 1fr 4.5rem;
  align-items: center;
  gap: ${spacing.md};
  font-size: ${fontSize.sm};

  & > span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & > span:last-child {
    color: ${colors.textMuted};
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
`;

const Bar = styled.span<{ $share: number; $current: boolean }>`
  height: 10px;
  width: ${({ $share }) => `${Math.max($share * 100, 4)}%`};
  border-radius: ${radius.pill};
  background: ${({ $current }) => ($current ? colors.primary : colors.borderStrong)};
  transition: width ${motion.slow};
`;
