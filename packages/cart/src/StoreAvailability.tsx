import { useState } from "react";
import { css, styled } from "@yak/react";
import { getProduct } from "@example/data";
import { colors, focusRing, fontSize, resetButton, spacing } from "@example/theme";
import { PickupNote } from "./PickupNote";
import { StockDot } from "./StockDot";
import { getStoreStock, stores } from "./storeData";
import { StoreStockDialog } from "./StoreStockDialog";

type StoreAvailabilityProps = { productSlug: string; compact?: boolean };

export function StoreAvailability({ productSlug, compact = false }: StoreAvailabilityProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const product = getProduct(productSlug);
  if (!product) {
    return null;
  }

  const stock = getStoreStock(productSlug);
  const storesWithStock = stock.filter((entry) => entry.level !== "none");
  const nearest = storesWithStock[0];

  return (
    <Wrapper $compact={compact}>
      <Summary>
        <StockDot level={nearest ? nearest.level : "none"} />
        {storesWithStock.length > 0
          ? `Available in ${storesWithStock.length} of ${stores.length} stores`
          : "Not available in stores"}
      </Summary>
      {nearest && !compact && <PickupNote store={nearest.store} />}
      <StoresButton type="button" onClick={() => setDialogOpen(true)}>
        {compact ? "Stores" : "Check stock in stores"}
      </StoresButton>
      <StoreStockDialog
        productName={product.name}
        deliveryDays={product.deliveryDays}
        stock={stock}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $compact: boolean }>`
  display: flex;
  flex-direction: ${({ $compact }) => ($compact ? "row" : "column")};
  flex-wrap: wrap;
  gap: ${spacing.xs} ${spacing.md};
  font-size: ${fontSize.sm};

  ${({ $compact }) =>
    $compact &&
    css`
      align-items: center;
      font-size: ${fontSize.xs};
    `}
`;

const Summary = styled.p`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
`;

const StoresButton = styled.button`
  ${resetButton};
  ${focusRing};
  align-self: flex-start;
  color: ${colors.primary};
  text-decoration: underline;
  text-underline-offset: 3px;
`;
