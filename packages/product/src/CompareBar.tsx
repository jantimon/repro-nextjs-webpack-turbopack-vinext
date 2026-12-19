import { useState } from "react";
import { keyframes, styled } from "@yak/react";
import { getProduct, type Product } from "@example/data";
import { breakpoints, colors, motion, pagePadding, shadow, spacing, zIndex } from "@example/theme";
import { Button } from "@example/ui";
import { CompareBarItem } from "./CompareBarItem";
import { LazyCompareDrawer } from "./LazyCompareDrawer";
import { MAX_COMPARED, clearCompared, removeCompared, useComparedSlugs } from "./compareStore";

export function CompareBar() {
  const comparedSlugs = useComparedSlugs();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (comparedSlugs.length === 0) {
    return null;
  }

  const compared = comparedSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);
  const emptySlots = MAX_COMPARED - compared.length;

  return (
    <Bar aria-label="Product comparison">
      <Slots>
        {compared.map((product) => (
          <CompareBarItem
            key={product.slug}
            product={product}
            onRemove={() => removeCompared(product.slug)}
          />
        ))}
        {Array.from({ length: emptySlots }, (_, index) => (
          <CompareBarItem key={`empty-${index}`} />
        ))}
      </Slots>
      <Actions>
        <Button variant="ghost" size="sm" onClick={clearCompared}>
          Clear
        </Button>
        <Button size="sm" disabled={compared.length < 2} onClick={() => setDrawerOpen(true)}>
          Compare now ({compared.length})
        </Button>
      </Actions>
      {drawerOpen && (
        <LazyCompareDrawer
          products={compared}
          onRemove={removeCompared}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </Bar>
  );
}

const slideUp = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`;

const Bar = styled.aside`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  /* Above the floating chat button, which would cover "Compare now". */
  z-index: ${zIndex.dropdown};
  padding-block: ${spacing.md};
  border-top: 1px solid ${colors.border};
  background: ${colors.surface};
  box-shadow: ${shadow.lg};
  animation: ${slideUp} ${motion.slow};

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Slots = styled.ul`
  ${pagePadding};
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm};

  ${breakpoints.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const Actions = styled.div`
  ${pagePadding};
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.sm};
`;
