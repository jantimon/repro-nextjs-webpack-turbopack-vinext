import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";

type Align = "start" | "end";

type TableProps = {
  caption: string;
  columns: { key: string; label: string; align?: Align }[];
  rows: Record<string, ReactNode>[];
  zebra?: boolean;
};

export function Table({ caption, columns, rows, zebra = false }: TableProps) {
  return (
    <Scroller>
      <Grid $zebra={zebra}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <HeaderCell key={column.key} scope="col" $align={column.align ?? "start"}>
                {column.label}
              </HeaderCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column) => (
                <td key={column.key} data-align={column.align ?? "start"}>
                  {row[column.key] ?? "–"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Grid>
    </Scroller>
  );
}

const Scroller = styled.div`
  max-width: 100%;
  overflow-x: auto;
`;

const Grid = styled.table<{ $zebra: boolean }>`
  width: 100%;
  border-collapse: collapse;
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-variant-numeric: tabular-nums;

  & > caption {
    padding-bottom: ${spacing.sm};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-align: start;
  }

  & td {
    padding: ${spacing.sm} ${spacing.md};
    border-bottom: 1px solid ${colors.border};
    vertical-align: top;
  }

  & td[data-align="end"] {
    text-align: end;
  }

  ${({ $zebra }) =>
    $zebra &&
    css`
      & tbody > tr:nth-child(even) {
        background: ${colors.surfaceRaised};
      }
    `}

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;

const HeaderCell = styled.th<{ $align: Align }>`
  position: sticky;
  top: 0;
  padding: ${spacing.sm} ${spacing.md};
  border-bottom: 2px solid ${colors.borderStrong};
  background: ${colors.surface};
  font-weight: ${fontWeight.bold};
  text-align: ${({ $align }) => $align};
  white-space: nowrap;
`;
