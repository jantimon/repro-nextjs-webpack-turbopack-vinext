import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import type { SizeChart } from "./productDetails";

export function SizeTable({ chart }: { chart: SizeChart }) {
  const [firstColumn, ...otherColumns] = chart.columns;
  return (
    <Scroller tabIndex={0} aria-label="Size chart, scrolls sideways">
      <Table>
        <thead>
          <tr>
            <HeadCell scope="col">{firstColumn}</HeadCell>
            {otherColumns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map(([size, ...values]) => (
            <tr key={size}>
              <HeadCell scope="row">{size}</HeadCell>
              {values.map((value, index) => (
                <td key={otherColumns[index]}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Scroller>
  );
}

const Scroller = styled.div`
  overflow-x: auto;
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${fontSize.sm};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  & th,
  & td {
    padding: ${spacing.sm} ${spacing.md};
    text-align: left;
    border-bottom: 1px solid ${colors.border};
  }

  & tbody tr:last-child > * {
    border-bottom: 0;
  }

  & thead th {
    color: ${colors.textMuted};
    font-weight: ${fontWeight.medium};
  }

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;

const HeadCell = styled.th`
  position: sticky;
  left: 0;
  background: ${colors.surfaceRaised};
  font-weight: ${fontWeight.bold};
`;
