import { styled } from "@yak/react";
import type { StockLevel } from "./storeData";

type StockDotProps = { level: "high" | "low" | "none" };

const fills: Record<StockLevel, string> = {
  high: "currentColor",
  low: "linear-gradient(90deg, currentColor 50%, transparent 50%)",
  none: "transparent",
};

const labels: Record<StockLevel, string> = {
  high: "In stock",
  low: "Few left",
  none: "Out of stock",
};

// Filled, half or empty, so the level does not depend on colour alone.
export function StockDot({ level }: StockDotProps) {
  return <Dot role="img" aria-label={labels[level]} $level={level} />;
}

const Dot = styled.span<{ $level: StockLevel }>`
  display: inline-block;
  flex-shrink: 0;
  width: 10px;
  height: 10px;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  background: ${({ $level }) => fills[$level]};
`;
