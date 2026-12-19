import { styled } from "@yak/react";
import { type Product, formatWeight } from "@example/data";
import { ProductCode } from "@example/product";
import { colors, fontSize, spacing, truncate } from "@example/theme";

export function ProductMeta({ product }: { product: Product }) {
  const itemNumber = product.id.replace(/^p/, "").padStart(6, "0");
  return (
    <Meta>
      <ProductCode code={itemNumber} />
      <span>{product.subcategory}</span>
      <span>{formatWeight(product.weightGrams)}</span>
    </Meta>
  );
}

const Meta = styled.p`
  ${truncate};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > * + *::before {
    content: "·";
    margin-inline: ${spacing.xs};
  }
`;
