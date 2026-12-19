import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { fontSize, fontWeight, spacing } from "@example/theme";

type SummaryRowProps = {
  label: ReactNode;
  amount: number;
  strong?: boolean;
  negative?: boolean;
};

export function SummaryRow({ label, amount, strong = false, negative = false }: SummaryRowProps) {
  const value = amount === 0 && !strong ? "Free" : formatPrice(amount);
  return (
    <Row $strong={strong}>
      <dt>{label}</dt>
      <dd>{negative ? `− ${value}` : value}</dd>
    </Row>
  );
}

const Row = styled.div<{ $strong: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  padding-block: ${spacing.xs};
  font-size: ${({ $strong }) => ($strong ? fontSize.lg : fontSize.sm)};

  & dd {
    font-variant-numeric: tabular-nums;
  }

  ${({ $strong }) =>
    $strong &&
    css`
      margin-top: ${spacing.sm};
      padding-top: ${spacing.sm};
      border-top: 1px solid currentColor;
      font-weight: ${fontWeight.bold};
    `}
`;
