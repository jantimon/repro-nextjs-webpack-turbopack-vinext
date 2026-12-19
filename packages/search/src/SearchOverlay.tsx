import { useRouter } from "next/router";
import { type FormEvent, useDeferredValue, useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { products, searchProducts, useLocalStorage } from "@example/data";
import { PopularCategories, ProductCarousel } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  layout,
  motion,
  radius,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";
import { Button, Icon, IconButton, TextField } from "@example/ui";
import { ProductSuggestion } from "./ProductSuggestion";
import { RecentSearches } from "./RecentSearches";
import { SearchBrandHit } from "./SearchBrandHit";
import { SearchCategoryHits } from "./SearchCategoryHits";
import { findBrand, getQuerySuggestions } from "./searchContent";
import { SearchGuideResults } from "./SearchGuideResults";
import { SearchSuggestionList } from "./SearchSuggestionList";
import { TrendingSearches } from "./TrendingSearches";

const MAX_RECENT_SEARCHES = 5;
const MAX_PRODUCT_SUGGESTIONS = 5;

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>("recent-searches", []);

  const text = deferredQuery.trim();
  const matches = text ? searchProducts(text) : [];
  const brand = findBrand(text);
  const bestsellers = products.filter((product) => product.tags.includes("bestseller"));

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function search(value: string) {
    const next = value.trim();
    if (!next) {
      return;
    }
    setRecentSearches(
      [next, ...recentSearches.filter((item) => item !== next)].slice(0, MAX_RECENT_SEARCHES),
    );
    onClose();
    void router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    search(query);
  }

  return (
    <Backdrop onClick={onClose}>
      <Panel
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        onClick={(event) => event.stopPropagation()}
      >
        <Form role="search" onSubmit={handleSubmit}>
          <TextField
            label="Search the shop"
            hideLabel
            type="search"
            placeholder="Search tents, jackets, stoves…"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <IconButton icon={<Icon name="close" />} label="Close search" onClick={onClose} />
        </Form>

        {text ? (
          <Results>
            <div>
              <SearchSuggestionList
                key={text}
                query={text}
                suggestions={getQuerySuggestions(text)}
                loading={query.trim() !== text}
                onSelect={search}
              />
              {brand && <SearchBrandHit brand={brand.name} productCount={matches.length} />}
              <SearchCategoryHits query={text} limit={3} />
            </div>
            <div>
              <h2>Products</h2>
              {matches.length > 0 ? (
                <ul>
                  {matches.slice(0, MAX_PRODUCT_SUGGESTIONS).map((product) => (
                    <li key={product.id}>
                      <ProductSuggestion product={product} onSelect={onClose} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No products match “{text}”.</p>
              )}
              {matches.length > MAX_PRODUCT_SUGGESTIONS && (
                <Button variant="ghost" onClick={() => search(text)}>
                  Show all {matches.length} products
                </Button>
              )}
              <SearchGuideResults query={text} limit={2} />
            </div>
          </Results>
        ) : (
          <>
            <RecentSearches
              searches={recentSearches}
              onSelect={search}
              onClear={() => setRecentSearches([])}
            />
            <TrendingSearches />
            <PopularCategories title="Browse categories" />
            <ProductCarousel title="Popular right now" products={bestsellers} />
          </>
        )}
      </Panel>
    </Backdrop>
  );
}

const dropIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.overlay};
  background: ${colors.overlay};
`;

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
  height: 100%;
  padding: ${spacing.lg};
  overflow-y: auto;
  background: ${colors.background};
  animation: ${dropIn} ${motion.normal};

  ${breakpoints.md} {
    max-width: ${layout.maxWidth};
    height: auto;
    max-height: calc(100vh - ${spacing.xxxl});
    margin: ${spacing.xl} auto 0;
    padding: ${spacing.xl};
    border-radius: ${radius.lg};
    box-shadow: ${shadow.lg};
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};
`;

const Results = styled.div`
  display: grid;
  gap: ${spacing.xl};

  & > div {
    display: grid;
    align-content: start;
    gap: ${spacing.lg};
  }

  & h2 {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
    text-transform: uppercase;
  }

  & > div > ul {
    display: grid;
    gap: ${spacing.sm};
  }

  ${breakpoints.lg} {
    grid-template-columns: 2fr 3fr;
  }
`;
