import { styled } from "@yak/react";
import { getProduct } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { Drawer } from "@example/ui";
import { DescriptionSection } from "./DescriptionSection";
import { HighlightList } from "./HighlightList";
import { getProductDetails } from "./productDetails";
import { getProductExtras } from "./productExtras";
import { UsageTags } from "./UsageTags";

type ProductDetailsDrawerProps = { onClose: () => void; productSlug: string };

export default function ProductDetailsDrawer({ onClose, productSlug }: ProductDetailsDrawerProps) {
  const product = getProduct(productSlug);
  if (!product) {
    return null;
  }
  const details = getProductDetails(product);
  const { stats } = getProductExtras(product);

  return (
    <Drawer open onClose={onClose} title="Details" side="left">
      <Body>
        <DescriptionSection summary={product.summary} paragraphs={details.description} />
        <HighlightList items={details.highlights} material={details.materials[0]?.name} />
        <UsageTags activities={details.usage} season={stats.season} />
      </Body>
    </Drawer>
  );
}

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};

  ${breakpoints.md} {
    gap: ${spacing.xxl};
  }
`;
