import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import { DeliveryOptions } from "./DeliveryOptions";
import type { StoreStock } from "./storeData";
import { StoreStockRow } from "./StoreStockRow";

type StoreStockDialogProps = {
  productName: string;
  deliveryDays: number;
  stock: StoreStock[];
  open: boolean;
  onClose: () => void;
};

export function StoreStockDialog({
  productName,
  deliveryDays,
  stock,
  open,
  onClose,
}: StoreStockDialogProps) {
  const nearestWithStock = stock.find((entry) => entry.level !== "none");

  return (
    <Dialog open={open} onClose={onClose} title={`${productName} in our stores`} size="md">
      <List>
        {stock.map((entry) => (
          <StoreStockRow key={entry.store.id} stock={entry} />
        ))}
      </List>
      <DeliveryOptions deliveryDays={deliveryDays} pickupStore={nearestWithStock?.store} />
    </Dialog>
  );
}

const List = styled.ul`
  max-height: 320px;
  overflow-y: auto;
  margin-bottom: ${spacing.md};

  ${breakpoints.md} {
    max-height: none;
  }
`;
