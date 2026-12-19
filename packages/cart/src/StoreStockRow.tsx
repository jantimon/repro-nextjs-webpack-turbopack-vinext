import { css, styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { StockDot } from "./StockDot";
import type { StoreStock } from "./storeData";

const stockText = {
  high: "In stock",
  low: "Only a few left",
  none: "Not in stock",
} as const;

export function StoreStockRow({ stock }: { stock: StoreStock }) {
  const { store, level } = stock;
  return (
    <Row $empty={level === "none"}>
      <div>
        <strong>{store.name}</strong> · {store.distanceKm.toFixed(1)} km
        <Hours>
          {store.address} · {store.hours}
        </Hours>
      </div>
      <Stock $level={level}>
        <StockDot level={level} />
        {stockText[level]}
      </Stock>
    </Row>
  );
}

const Row = styled.li<{ $empty: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  padding-block: ${spacing.md};
  border-bottom: 1px solid ${colors.border};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
  }

  ${({ $empty }) =>
    $empty &&
    css`
      color: ${colors.textMuted};
    `}
`;

const Hours = styled.span`
  display: block;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Stock = styled.span<{ $level: "high" | "low" | "none" }>`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${({ $level }) => ($level === "none" ? colors.textMuted : $level === "low" ? colors.warning : colors.success)};
  font-weight: ${fontWeight.medium};
  white-space: nowrap;
`;
