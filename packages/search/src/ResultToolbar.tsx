import { type ReactNode, useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  resetButton,
  spacing,
  truncate,
} from "@example/theme";
import { Tabs } from "@example/ui";
import { ActiveFilters } from "./ActiveFilters";
import { type FilterState, getActiveFilters, type ListingView, type SortOrder } from "./filters";
import { LazySaveSearchDialog } from "./LazySaveSearchDialog";
import { MobileFilterButton } from "./MobileFilterButton";
import { SortSelect } from "./SortSelect";
import { ViewToggle } from "./ViewToggle";

type ResultToolbarProps = {
  resultCount: number;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  sort: SortOrder;
  onSortChange: (sort: SortOrder) => void;
  view: ListingView;
  onViewChange: (view: ListingView) => void;
  onOpenFilters: () => void;
  pending: boolean;
  /** The product results, shown below the toolbar. */
  children: ReactNode;
  /** Guide results; when given, products and guides become two tabs. */
  guideResults?: ReactNode;
};

export function ResultToolbar({
  resultCount,
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  view,
  onViewChange,
  onOpenFilters,
  pending,
  children,
  guideResults,
}: ResultToolbarProps) {
  const [saveOpen, setSaveOpen] = useState(false);
  const activeFilters = getActiveFilters(filters);

  const products = (
    <>
      <Bar $pending={pending}>
        <Count aria-live="polite">{pluralize(resultCount, "product", "products")}</Count>
        <MobileFilterButton activeCount={activeFilters.length} onClick={onOpenFilters} />
        <SaveButton type="button" onClick={() => setSaveOpen(true)}>
          Save search
        </SaveButton>
        <SortSelect value={sort} onChange={onSortChange} />
        <ViewToggle value={view} onChange={onViewChange} disabled={pending} />
      </Bar>
      {saveOpen && (
        <LazySaveSearchDialog
          resultCount={resultCount}
          filterLabels={activeFilters.map((filter) => filter.label)}
          onClose={() => setSaveOpen(false)}
        />
      )}
      <ActiveFilters filters={filters} onChange={onFiltersChange} />
      {children}
    </>
  );

  if (!guideResults) {
    return products;
  }
  return (
    <Tabs
      tabs={[
        { id: "products", label: `Products (${resultCount})`, content: products },
        { id: "guides", label: "Guides", content: guideResults },
      ]}
    />
  );
}

const Bar = styled.div<{ $pending: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  padding-block: ${spacing.sm};

  ${({ $pending }) =>
    $pending &&
    css`
      opacity: 0.6;
      cursor: progress;
    `}

  ${breakpoints.md} {
    flex-wrap: nowrap;
    gap: ${spacing.md};
  }
`;

const Count = styled.p`
  ${truncate};
  flex: 1;
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
`;

const SaveButton = styled.button`
  ${resetButton};
  ${focusRing};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: underline;
  white-space: nowrap;
`;
