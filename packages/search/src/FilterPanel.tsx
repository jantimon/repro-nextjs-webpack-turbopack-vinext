import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, layout, spacing } from "@example/theme";
import { BrandFilter } from "./BrandFilter";
import { ColorFilter } from "./ColorFilter";
import { FilterGroup } from "./FilterGroup";
import { type FilterState, getOptions, getPriceBounds } from "./filters";
import { PriceRangeFilter } from "./PriceRangeFilter";
import { RatingFilter } from "./RatingFilter";

type FilterPanelProps = {
  products: Product[];
  filters: FilterState;
  onChange: (filters: FilterState) => void;
};

export function FilterPanel({ products, filters, onChange }: FilterPanelProps) {
  const update = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });
  const inStockCount = products.filter((product) => product.stock > 0).length;

  return (
    <Panel aria-label="Filters">
      <FilterGroup
        title="Type"
        activeCount={filters.subcategories.length}
        options={getOptions(products, (product) => product.subcategory)}
        selected={filters.subcategories}
        onChange={(subcategories) => update({ subcategories })}
      />
      <FilterGroup title="Price" activeCount={filters.price ? 1 : 0}>
        <PriceRangeFilter
          bounds={getPriceBounds(products)}
          value={filters.price}
          onChange={(price) => update({ price })}
        />
      </FilterGroup>
      <FilterGroup title="Brand" activeCount={filters.brands.length}>
        <BrandFilter
          options={getOptions(products, (product) => product.brand)}
          selected={filters.brands}
          onChange={(brands) => update({ brands })}
        />
      </FilterGroup>
      <FilterGroup title="Colour" activeCount={filters.colors.length} defaultOpen={false}>
        <ColorFilter
          options={getOptions(products, (product) => product.colors)}
          selected={filters.colors}
          onChange={(colors) => update({ colors })}
        />
      </FilterGroup>
      <FilterGroup title="Customer rating" activeCount={filters.minRating > 0 ? 1 : 0}>
        <RatingFilter value={filters.minRating} onChange={(minRating) => update({ minRating })} />
      </FilterGroup>
      <FilterGroup
        title="Availability"
        activeCount={filters.inStockOnly ? 1 : 0}
        options={[{ value: "in-stock", label: "In stock only", count: inStockCount }]}
        selected={filters.inStockOnly ? ["in-stock"] : []}
        onChange={(selected) => update({ inStockOnly: selected.includes("in-stock") })}
      />
    </Panel>
  );
}

const Panel = styled.aside`
  display: flex;
  flex-direction: column;

  ${breakpoints.lg} {
    position: sticky;
    top: calc(${layout.headerHeight} + ${spacing.lg});
    max-height: calc(100vh - ${layout.headerHeight} - ${spacing.xl});
    overflow-y: auto;
  }
`;
