import { useState } from "react";
import { styled } from "@yak/react";
import { type Product, pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { LazyWarrantyDialog } from "./LazyWarrantyDialog";
import { getProductDetails } from "./productDetails";

export function WarrantyInfo({ product }: { product: Product }) {
  const { warrantyYears } = getProductDetails(product);
  const extended = warrantyYears > 2;
  const [termsOpen, setTermsOpen] = useState(false);
  return (
    <Panel aria-labelledby="warranty-title">
      <Years aria-hidden>{warrantyYears}</Years>
      <div>
        <h2 id="warranty-title">{pluralize(warrantyYears, "year", "years")} warranty</h2>
        <p>
          {extended
            ? `${product.brand} extends the legal two years to ${warrantyYears}. `
            : "The legal two-year warranty applies. "}
          It covers defects in material and workmanship, not wear from normal use or damage from
          accidents. Keep your receipt: you find it in your account under Orders.
        </p>
        <button type="button" aria-haspopup="dialog" onClick={() => setTermsOpen(true)}>
          Warranty terms
        </button>
      </div>
      {termsOpen && (
        <LazyWarrantyDialog
          brand={product.brand}
          years={warrantyYears}
          onClose={() => setTermsOpen(false)}
        />
      )}
    </Panel>
  );
}

const Panel = styled.section`
  display: flex;
  gap: ${spacing.lg};
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};
  font-size: ${fontSize.sm};

  & h2 {
    margin-bottom: ${spacing.xs};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
  }

  & button {
    ${resetButton};
    ${focusRing};
    margin-top: ${spacing.sm};
    color: ${colors.primary};
    font-weight: ${fontWeight.medium};
    text-decoration: underline;
  }

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;

const Years = styled.span`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};

  ${breakpoints.md} {
    width: 72px;
    height: 72px;
    font-size: ${fontSize.xxl};
  }
`;
