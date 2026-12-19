import { styled } from "@yak/react";
import { type Product, pluralize } from "@example/data";
import { spacing } from "@example/theme";
import { Button, Drawer } from "@example/ui";
import { emptyFilters, type FilterState } from "./filters";
import { FilterPanel } from "./FilterPanel";

type FilterDrawerProps = {
  open: boolean;
  onClose: () => void;
  products: Product[];
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  resultCount: number;
};

export function FilterDrawer({
  open,
  onClose,
  products,
  filters,
  onChange,
  resultCount,
}: FilterDrawerProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Filter"
      side="left"
      footer={
        <Actions>
          <Button variant="secondary" onClick={() => onChange(emptyFilters)}>
            Reset
          </Button>
          <Button onClick={onClose} disabled={resultCount === 0}>
            Show {pluralize(resultCount, "product", "products")}
          </Button>
        </Actions>
      }
    >
      <FilterPanel products={products} filters={filters} onChange={onChange} />
    </Drawer>
  );
}

const Actions = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${spacing.sm};
`;
