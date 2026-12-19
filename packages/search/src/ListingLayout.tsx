import { type ReactNode, useState, useTransition } from "react";
import { styled } from "@yak/react";
import type { Guide, Product } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { FilterDrawer } from "./FilterDrawer";
import { FilterPanel } from "./FilterPanel";
import {
  applyFilters,
  emptyFilters,
  type FilterState,
  type ListingView,
  PAGE_SIZE,
  type SortOrder,
  sortProducts,
} from "./filters";
import { ListingResults } from "./ListingResults";
import { Pagination } from "./Pagination";
import { ResultToolbar } from "./ResultToolbar";

type ListingLayoutProps = {
  products: Product[];
  bannerGuide?: Guide;
  guideResults?: ReactNode;
};

export function ListingLayout({ products, bannerGuide, guideResults }: ListingLayoutProps) {
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState<SortOrder>("relevance");
  const [view, setView] = useState<ListingView>("grid");
  const [pages, setPages] = useState({ first: 1, last: 1 });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const results = sortProducts(applyFilters(products, filters), sort);
  const visible = results.slice((pages.first - 1) * PAGE_SIZE, pages.last * PAGE_SIZE);

  function changeFilters(next: FilterState) {
    startTransition(() => {
      setFilters(next);
      setPages({ first: 1, last: 1 });
    });
  }

  return (
    <Layout>
      <Sidebar>
        <FilterPanel products={products} filters={filters} onChange={changeFilters} />
      </Sidebar>
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        products={products}
        filters={filters}
        onChange={changeFilters}
        resultCount={results.length}
      />
      <div>
        <ResultToolbar
          resultCount={results.length}
          filters={filters}
          onFiltersChange={changeFilters}
          sort={sort}
          onSortChange={(next) => startTransition(() => setSort(next))}
          view={view}
          onViewChange={setView}
          onOpenFilters={() => setDrawerOpen(true)}
          pending={pending}
          guideResults={guideResults}
        >
          <ListingResults
            products={visible}
            view={view}
            pending={pending}
            bannerGuide={bannerGuide}
          />
          <Pagination
            firstPage={pages.first}
            lastPage={pages.last}
            pageCount={Math.ceil(results.length / PAGE_SIZE)}
            remaining={Math.min(PAGE_SIZE, results.length - pages.last * PAGE_SIZE)}
            onSelect={(page) => setPages({ first: page, last: page })}
            onLoadMore={() => setPages({ ...pages, last: pages.last + 1 })}
          />
        </ResultToolbar>
      </div>
    </Layout>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${breakpoints.lg} {
    grid-template-columns: 260px minmax(0, 1fr);
    align-items: start;
  }
`;

const Sidebar = styled.div`
  display: none;

  ${breakpoints.lg} {
    display: block;
  }
`;
