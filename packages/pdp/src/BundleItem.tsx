import { css, styled } from "@yak/react";
import { type Product, formatPrice } from "@example/data";
import { ProductImage } from "@example/product";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

type BundleItemProps = {
  product: Product;
  checked: boolean;
  locked: boolean;
  showPlus: boolean;
  onChange: (checked: boolean) => void;
};

export function BundleItem({ product, checked, locked, showPlus, onChange }: BundleItemProps) {
  return (
    <Item $checked={checked} $showPlus={showPlus}>
      <ProductImage category={product.category} name={product.name} />
      <Label>
        <input
          type="checkbox"
          checked={checked}
          disabled={locked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{locked ? `This item: ${product.name}` : product.name}</span>
      </Label>
      <strong>{formatPrice(product.price)}</strong>
    </Item>
  );
}

const Item = styled.li<{ $checked: boolean; $showPlus: boolean }>`
  position: relative;
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.sm};
  border-radius: ${radius.md};
  opacity: ${({ $checked }) => ($checked ? 1 : 0.6)};

  & > strong {
    font-weight: ${fontWeight.bold};
  }

  ${({ $showPlus }) =>
    $showPlus &&
    css`
      &::before {
        content: "+";
        position: absolute;
        top: -${spacing.md};
        left: ${spacing.xl};
        color: ${colors.textMuted};
        font-size: ${fontSize.lg};
        font-weight: ${fontWeight.bold};
      }
    `}
`;

const Label = styled.label`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};
  cursor: pointer;

  & > input {
    accent-color: ${colors.primary};
    margin-top: 3px;
  }
`;
