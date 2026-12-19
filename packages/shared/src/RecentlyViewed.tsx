import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { getProduct, type Product, useLocalStorage } from "@example/data";
import { ProductCarousel } from "@example/product";
import { spacing } from "@example/theme";
import { Button, Section, Skeleton } from "@example/ui";
import { LazyRecentlyViewedDrawer } from "./LazyRecentlyViewedDrawer";

type RecentlyViewedProps = { excludeSlug?: string };

const MAX_REMEMBERED = 12;

export function RecentlyViewed({ excludeSlug }: RecentlyViewedProps) {
  const [viewedSlugs, setViewedSlugs] = useLocalStorage<string[]>("recently-viewed", []);
  const [mounted, setMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !excludeSlug || viewedSlugs[0] === excludeSlug) {
      return;
    }
    const others = viewedSlugs.filter((slug) => slug !== excludeSlug);
    setViewedSlugs([excludeSlug, ...others].slice(0, MAX_REMEMBERED));
  }, [mounted, excludeSlug, viewedSlugs, setViewedSlugs]);

  if (!mounted) {
    return (
      <Section title="Recently viewed">
        <Placeholder aria-hidden="true">
          {[1, 2, 3, 4].map((key) => (
            <Skeleton key={key} width="220px" height="320px" radius="md" />
          ))}
        </Placeholder>
      </Section>
    );
  }

  const viewed = viewedSlugs
    .filter((slug) => slug !== excludeSlug)
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);

  if (viewed.length === 0) {
    return null;
  }

  return (
    <Section title="Recently viewed" action={{ label: "Wishlist", href: "/wishlist" }}>
      <ProductCarousel title="Pick up where you left off" products={viewed} />
      <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
        Show all ({viewed.length})
      </Button>
      {drawerOpen && (
        <LazyRecentlyViewedDrawer
          products={viewed}
          onClear={() => setViewedSlugs([])}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </Section>
  );
}

const Placeholder = styled.div`
  display: flex;
  gap: ${spacing.lg};
  overflow: hidden;
`;
