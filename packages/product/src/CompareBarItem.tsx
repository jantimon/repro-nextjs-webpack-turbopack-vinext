import { styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  colors,
  focusRing,
  fontSize,
  radius,
  resetButton,
  spacing,
  truncate,
} from "@example/theme";
import { Icon } from "@example/ui";

type CompareBarItemProps = { product?: Product; onRemove?: () => void };

export function CompareBarItem({ product, onRemove }: CompareBarItemProps) {
  if (!product) {
    return <Slot $empty>Add a product</Slot>;
  }

  return (
    <Slot $empty={false}>
      <span>{product.name}</span>
      <RemoveButton type="button" aria-label={`Remove ${product.name}`} onClick={onRemove}>
        <Icon name="close" size={16} />
      </RemoveButton>
    </Slot>
  );
}

const Slot = styled.li<{ $empty: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.xs};
  min-height: 44px;
  padding: ${spacing.xs} ${spacing.sm};
  border: 1px ${({ $empty }) => ($empty ? "dashed" : "solid")} ${colors.border};
  border-radius: ${radius.sm};
  color: ${({ $empty }) => ($empty ? colors.textMuted : colors.text)};
  font-size: ${fontSize.sm};

  & > span {
    ${truncate};
  }
`;

const RemoveButton = styled.button`
  ${resetButton};
  ${focusRing};
  display: grid;
  place-items: center;
  padding: ${spacing.xs};
  border-radius: ${radius.pill};
  color: ${colors.textMuted};

  &:hover {
    color: ${colors.danger};
  }
`;
