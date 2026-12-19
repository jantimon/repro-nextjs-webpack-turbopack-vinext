import { useState } from "react";
import { styled } from "@yak/react";
import { StoreStockRow } from "@example/cart";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, TextField } from "@example/ui";
import { pickupStores } from "./checkoutData";

type PickupStoreDialogProps = {
  onClose: () => void;
  selectedId?: string;
  onSelect: (storeId: string) => void;
};

export default function PickupStoreDialog({
  onClose,
  selectedId,
  onSelect,
}: PickupStoreDialogProps) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = pickupStores.filter(
    ({ store }) =>
      search === "" ||
      store.name.toLowerCase().includes(search) ||
      store.address.toLowerCase().includes(search),
  );
  const availableCount = pickupStores.filter((stock) => stock.level !== "none").length;

  return (
    <Dialog open onClose={onClose} title="Choose a pick-up store">
      <TextField
        label="Town or store name"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <Meta>
        Your whole order is ready to collect in {availableCount} of {pickupStores.length} stores.
      </Meta>
      {matches.length === 0 ? (
        <Meta role="status">No store matches “{query}”.</Meta>
      ) : (
        <List>
          {matches.map((stock) => (
            <Item key={stock.store.id}>
              <ul>
                <StoreStockRow stock={stock} />
              </ul>
              <Button
                size="sm"
                variant={stock.store.id === selectedId ? "primary" : "secondary"}
                disabled={stock.level === "none"}
                aria-pressed={stock.store.id === selectedId}
                onClick={() => {
                  onSelect(stock.store.id);
                  onClose();
                }}
              >
                {stock.store.id === selectedId ? "Selected" : "Pick up here"}
              </Button>
              <small>Ready from {stock.store.pickupFrom} for orders placed before noon</small>
            </Item>
          ))}
        </List>
      )}
    </Dialog>
  );
}

const Meta = styled.p`
  margin: ${spacing.md} 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid ${colors.border};
`;

const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  padding-block: ${spacing.md};
  border-bottom: 1px solid ${colors.border};

  & > small {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;

    & > small {
      grid-column: 1 / -1;
    }
  }
`;
