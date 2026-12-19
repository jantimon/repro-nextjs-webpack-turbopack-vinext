import { css, styled } from "@yak/react";
import type { Product } from "@example/data";
import { EcoScore } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
  visuallyHidden,
} from "@example/theme";
import { compareSpecRows, getEcoScore, getWarrantyYears } from "./campaignContent";
import { CompareColumnHeader } from "./CompareColumnHeader";
import { CompareRow } from "./CompareRow";

type CompareTableProps = {
  products: Product[];
  onlyDifferences: boolean;
  onRemove: (slug: string) => void;
};

export function CompareTable({ products, onlyDifferences, onRemove }: CompareTableProps) {
  const rows = compareSpecRows.map((row) => {
    const values = products.map((product) => row.value(product));
    return { ...row, values, differs: new Set(values).size > 1 };
  });
  const visibleRows = onlyDifferences ? rows.filter((row) => row.differs) : rows;
  const hiddenCount = rows.length - visibleRows.length;
  const ecoScores = products.map((product) => getEcoScore(product));
  const showEcoRow = !onlyDifferences || new Set(ecoScores).size > 1;

  return (
    <Wrapper>
      <Scroller $columns={products.length} role="region" tabIndex={0} aria-label="Comparison table">
        <Table>
          <caption>Comparing {products.map((product) => product.name).join(", ")}</caption>
          <thead>
            <tr>
              <Corner>
                <span>Product</span>
              </Corner>
              {products.map((product) => (
                <CompareColumnHeader
                  key={product.slug}
                  product={product}
                  warrantyYears={getWarrantyYears(product)}
                  onRemove={onRemove}
                />
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <CompareRow
                key={row.id}
                label={row.label}
                values={row.values}
                differs={row.differs}
              />
            ))}
            {showEcoRow && (
              <CompareRow
                label="Eco score"
                values={ecoScores.map((score, index) => (
                  <EcoScore key={index} score={score} />
                ))}
                differs={new Set(ecoScores).size > 1}
              />
            )}
          </tbody>
        </Table>
      </Scroller>
      {hiddenCount > 0 && (
        <Hint>
          {hiddenCount} {hiddenCount === 1 ? "spec is" : "specs are"} the same for all products and
          hidden.
        </Hint>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.sm};
  margin-block: ${spacing.lg};
`;

const Scroller = styled.div<{ $columns: number }>`
  ${surface};
  overflow-x: auto;
  border-radius: ${radius.lg};

  ${({ $columns }) =>
    $columns > 2 &&
    css`
      scroll-snap-type: x proximity;
      scroll-padding-left: 140px;
    `}

  ${breakpoints.lg} {
    overflow-x: visible;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${fontSize.sm};

  caption {
    ${visuallyHidden};
  }

  tbody tr {
    border-top: 1px solid ${colors.border};
  }

  tbody th {
    position: sticky;
    left: 0;
    background: ${colors.surface};
  }
`;

const Corner = styled.td`
  position: sticky;
  left: 0;
  min-width: 140px;
  background: ${colors.surface};

  span {
    ${visuallyHidden};
  }
`;

const Hint = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.medium};
`;
