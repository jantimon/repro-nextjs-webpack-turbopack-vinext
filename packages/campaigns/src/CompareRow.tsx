import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";

type CompareRowProps = { label: string; values: ReactNode[]; differs: boolean };

export function CompareRow({ label, values, differs }: CompareRowProps) {
  return (
    <Row $differs={differs}>
      <th scope="row">
        {label}
        {differs && <span> · differs</span>}
      </th>
      {values.map((value, index) => (
        <Cell key={index} $differs={differs}>
          {value}
        </Cell>
      ))}
    </Row>
  );
}

const Row = styled.tr<{ $differs: boolean }>`
  th {
    padding: ${spacing.sm} ${spacing.md};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
    text-align: left;
  }

  th span {
    color: ${colors.accent};
    font-size: ${fontSize.xs};
  }

  ${({ $differs }) =>
    $differs &&
    css`
      background: ${colors.accentSubtle};
    `}
`;

const Cell = styled.td<{ $differs: boolean }>`
  padding: ${spacing.sm} ${spacing.md};
  border-left: 1px solid ${colors.border};
  font-weight: ${({ $differs }) => ($differs ? fontWeight.bold : fontWeight.regular)};
`;
