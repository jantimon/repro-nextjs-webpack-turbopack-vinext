import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing, truncate } from "@example/theme";

type DefinitionListProps = { items: { term: ReactNode; value: ReactNode }[]; dense?: boolean };

export function DefinitionList({ items, dense = false }: DefinitionListProps) {
  return (
    <List $dense={dense}>
      {items.map((item, index) => (
        <Row key={index}>
          <Term>{item.term}</Term>
          <dd>{item.value}</dd>
        </Row>
      ))}
    </List>
  );
}

const List = styled.dl<{ $dense: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $dense }) => ($dense ? spacing.xs : spacing.sm)};
  margin: 0;
  font-size: ${({ $dense }) => ($dense ? fontSize.sm : fontSize.md)};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${spacing.md};
  padding-bottom: ${spacing.xs};
  border-bottom: 1px solid ${colors.border};

  & > dd {
    margin: 0;
    text-align: right;
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);

    & > dd {
      text-align: left;
    }
  }
`;

const Term = styled.dt`
  ${truncate};
  color: ${colors.textMuted};
`;
