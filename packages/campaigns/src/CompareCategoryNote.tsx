import { styled } from "@yak/react";
import { getCategory, type Product } from "@example/data";
import { colors, fontSize, spacing } from "@example/theme";
import { Notice } from "@example/ui";

type CompareCategoryNoteProps = { products: Product[] };

export function CompareCategoryNote({ products }: CompareCategoryNoteProps) {
  const categoryIds = [...new Set(products.map((product) => product.category))];

  if (categoryIds.length < 2) {
    return null;
  }

  const names = categoryIds.map((id) => getCategory(id)?.name ?? id);

  return (
    <Wrapper>
      <Notice tone="warning" title="Different categories">
        You are comparing {names.slice(0, -1).join(", ")} and {names[names.length - 1]}. Only the
        specs they share are shown side by side.
      </Notice>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-block: ${spacing.md};
  color: ${colors.text};
  font-size: ${fontSize.sm};
`;
