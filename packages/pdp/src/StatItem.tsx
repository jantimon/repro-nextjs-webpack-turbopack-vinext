import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";

type StatItemProps = {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  highlight?: boolean;
};

export function StatItem({ icon, label, children, highlight = false }: StatItemProps) {
  return (
    <Item>
      <IconSlot $highlight={highlight} aria-hidden="true">
        {icon}
      </IconSlot>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </Item>
  );
}

const Item = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: ${spacing.sm};
  align-items: center;

  & > dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  & > dd {
    grid-column: 2;
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }
`;

const IconSlot = styled.span<{ $highlight: boolean }>`
  grid-row: span 2;
  display: grid;
  place-items: center;
  color: ${({ $highlight }) => ($highlight ? colors.accent : colors.primary)};
`;
