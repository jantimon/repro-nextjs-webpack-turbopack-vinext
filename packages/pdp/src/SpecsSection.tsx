import { useState } from "react";
import { styled } from "@yak/react";
import { type Product, formatWeight } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  resetButton,
  spacing,
} from "@example/theme";
import { Section } from "@example/ui";
import { DataSheetLink } from "./DataSheetLink";
import { LazySpecsCompareDrawer } from "./LazySpecsCompareDrawer";
import { getProductDetails } from "./productDetails";
import { SpecGroup } from "./SpecGroup";
import { WeightComparison } from "./WeightComparison";

export function SpecsSection({ product }: { product: Product }) {
  const { specs } = getProductDetails(product);
  const [compareOpen, setCompareOpen] = useState(false);
  const general = {
    title: "General",
    specs: [
      { label: "Brand", value: product.brand },
      { label: "Type", value: product.subcategory },
      { label: "Weight", value: formatWeight(product.weightGrams) },
      { label: "Colours", value: product.colors.join(", ") },
    ],
  };

  return (
    <Section title="Specifications" id="specs">
      <Groups>
        {[general, ...specs].map((group) => (
          <SpecGroup key={group.title} group={group} />
        ))}
      </Groups>
      <WeightComparison product={product} />
      <DataSheetLink product={product} />
      <CompareButton type="button" aria-haspopup="dialog" onClick={() => setCompareOpen(true)}>
        Compare specs with similar products
      </CompareButton>
      {compareOpen && (
        <LazySpecsCompareDrawer product={product} onClose={() => setCompareOpen(false)} />
      )}
    </Section>
  );
}

const Groups = styled.div`
  display: grid;
  gap: ${spacing.xl};
  margin-bottom: ${spacing.xl};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const CompareButton = styled.button`
  ${resetButton};
  ${focusRing};
  margin-top: ${spacing.lg};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
  text-decoration: underline;
`;
