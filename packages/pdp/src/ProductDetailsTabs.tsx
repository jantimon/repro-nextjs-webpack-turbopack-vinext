import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { Tabs } from "@example/ui";
import { DescriptionSection } from "./DescriptionSection";
import { InTheBoxList } from "./InTheBoxList";
import { MaterialsSection } from "./MaterialsSection";
import { getProductDetails } from "./productDetails";
import { SpecsSection } from "./SpecsSection";

export function ProductDetailsTabs({ product }: { product: Product }) {
  const details = getProductDetails(product);
  const boxCount = details.inTheBox.reduce((sum, item) => sum + item.count, 0);

  const tabs = [
    {
      id: "description",
      label: "Description",
      content: <DescriptionSection summary={product.summary} paragraphs={details.description} />,
    },
    { id: "specs", label: "Specifications", content: <SpecsSection product={product} /> },
    { id: "materials", label: "Materials & care", content: <MaterialsSection product={product} /> },
    {
      id: "box",
      label: `In the box (${boxCount})`,
      content: <InTheBoxList items={details.inTheBox} />,
    },
  ];

  return (
    <Wrapper id="details">
      <Tabs tabs={tabs} defaultTabId="description" />
    </Wrapper>
  );
}

const Wrapper = styled.section`
  margin-block: ${spacing.xxl};
  scroll-margin-top: ${spacing.xxxl};

  ${breakpoints.lg} {
    max-width: 880px;
  }
`;
