import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Avatar } from "@example/ui";
import { LazyAskExpertDialog } from "./LazyAskExpertDialog";
import { getProductDetails } from "./productDetails";

export function ExpertTip({ product }: { product: Product }) {
  const { expertTip } = getProductDetails(product);
  const [askOpen, setAskOpen] = useState(false);
  return (
    <Tip>
      <Avatar name={expertTip.author} />
      <blockquote>
        <p>“{expertTip.text}”</p>
        <footer>
          {expertTip.author}, gear advisor at {expertTip.store}
        </footer>
        <button type="button" aria-haspopup="dialog" onClick={() => setAskOpen(true)}>
          Ask our expert
        </button>
      </blockquote>
      {askOpen && (
        <LazyAskExpertDialog
          productName={product.name}
          expert={expertTip}
          onClose={() => setAskOpen(false)}
        />
      )}
    </Tip>
  );
}

const Tip = styled.aside`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  margin-block: ${spacing.xxl};
  padding: ${spacing.lg};
  border-left: 4px solid ${colors.accent};
  border-radius: ${radius.sm};
  background: ${colors.surface};

  & p {
    font-size: ${fontSize.md};
    line-height: ${lineHeight.normal};
  }

  & footer {
    margin-top: ${spacing.sm};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }

  & button {
    ${resetButton};
    ${focusRing};
    margin-top: ${spacing.md};
    color: ${colors.accent};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    padding: ${spacing.xl};

    & p {
      font-size: ${fontSize.lg};
    }
  }
`;
