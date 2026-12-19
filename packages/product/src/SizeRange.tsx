import { styled } from "@yak/react";
import type { CategoryId, Product } from "@example/data";
import { colors, fontSize } from "@example/theme";

const sizesByCategory: Partial<Record<CategoryId, string[]>> = {
  footwear: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
  clothing: ["XS", "S", "M", "L", "XL", "XXL"],
  climbing: ["XS", "S", "M", "L", "XL"],
};

type SizeRangeProps = { product: Product };

export function SizeRange({ product }: SizeRangeProps) {
  const sizes = sizesByCategory[product.category];
  if (!sizes) {
    return null;
  }

  const soldOut =
    product.stock === 0
      ? sizes.length
      : Math.min(Math.floor(30 / (product.stock + 5)), sizes.length);

  return (
    <Line $soldOut={soldOut === sizes.length}>
      Sizes {sizes[0]}–{sizes[sizes.length - 1]}
      {soldOut > 0 && soldOut < sizes.length && <span>, {soldOut} sold out</span>}
    </Line>
  );
}

const Line = styled.p<{ $soldOut: boolean }>`
  color: ${({ $soldOut }) => ($soldOut ? colors.danger : colors.textMuted)};
  font-size: ${fontSize.xs};

  & > span {
    color: ${colors.warning};
  }
`;
