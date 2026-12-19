import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { colors, focusRing, fontSize, spacing } from "@example/theme";
import { Icon } from "@example/ui";

export function DataSheetLink({ product }: { product: Product }) {
  const fileName = `${product.slug}-data-sheet.pdf`;
  return (
    <Download href={`/downloads/${fileName}`} download={fileName}>
      <Icon name="chevronDown" size={18} />
      Download data sheet (PDF, 240 KB)
    </Download>
  );
}

const Download = styled.a`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
