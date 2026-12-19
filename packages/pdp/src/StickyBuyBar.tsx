import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { type Product, formatPrice } from "@example/data";
import { VariantSummary } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  motion,
  shadow,
  spacing,
  truncate,
  zIndex,
} from "@example/theme";
import { Button } from "@example/ui";
import { AddToCartButton } from "./AddToCartButton";
import { LazyBuyOptionsDrawer } from "./LazyBuyOptionsDrawer";
import { getProductDetails } from "./productDetails";

export function StickyBuyBar({ product }: { product: Product }) {
  const [visible, setVisible] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const { sizes = [] } = getProductDetails(product);
  const color = product.colors[0] ?? "";

  useEffect(() => {
    const buyBox = document.getElementById("buy-box");
    if (!buyBox) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(buyBox);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Bar aria-hidden={!visible} $visible={visible}>
        <Summary>
          <strong>{product.name}</strong>
          <VariantSummary color={color} />
          <span>{formatPrice(product.price)}</span>
        </Summary>
        {sizes.length > 0 ? (
          <Button disabled={product.stock === 0} onClick={() => setOptionsOpen(true)}>
            Choose size
          </Button>
        ) : (
          <AddToCartButton product={product} color={color} disabled={product.stock === 0} />
        )}
      </Bar>
      {optionsOpen && (
        <LazyBuyOptionsDrawer product={product} onClose={() => setOptionsOpen(false)} />
      )}
    </>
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

const Bar = styled.div<{ $visible: boolean }>`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: ${zIndex.sticky};
  display: ${({ $visible }) => ($visible ? "grid" : "none")};
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  padding-bottom: calc(${spacing.md} + env(safe-area-inset-bottom));
  background: ${colors.surface};
  border-top: 1px solid ${colors.border};
  box-shadow: ${shadow.lg};
  animation: ${slideUp} ${motion.normal};

  ${breakpoints.md} {
    display: none;
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Summary = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  font-size: ${fontSize.sm};

  & > strong {
    ${truncate};
    font-weight: ${fontWeight.medium};
  }

  & > span {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }
`;
