import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";

const LOW_STOCK = 5;

type StockCountProps = { stock: number };

export function StockCount({ stock }: StockCountProps) {
  const level = stock === 0 ? "out" : stock < LOW_STOCK ? "low" : "in";
  const label = level === "out" ? "Sold out" : level === "low" ? `Only ${stock} left` : "In stock";
  return <Count $level={level}>{label}</Count>;
}

const Count = styled.span<{ $level: "in" | "low" | "out" }>`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.success};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
  }

  ${({ $level }) =>
    $level === "low" &&
    css`
      color: ${colors.warning};
      font-weight: ${fontWeight.bold};
    `}

  ${({ $level }) =>
    $level === "out" &&
    css`
      color: ${colors.danger};
    `}
`;
