import { css, styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { ProductImage } from "@example/product";
import { colors, focusRing, motion, radius, resetButton } from "@example/theme";

type GalleryThumbProps = {
  category: CategoryId;
  label: string;
  selected: boolean;
  onSelect: () => void;
};

export function GalleryThumb({ category, label, selected, onSelect }: GalleryThumbProps) {
  return (
    <Thumb
      type="button"
      aria-label={`Show ${label}`}
      aria-current={selected ? "true" : undefined}
      $selected={selected}
      onClick={onSelect}
    >
      <ProductImage category={category} name={label} />
    </Thumb>
  );
}

const Thumb = styled.button<{ $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  display: block;
  width: 100%;
  padding: 2px;
  border: 2px solid ${({ $selected }) => ($selected ? colors.primary : "transparent")};
  border-radius: ${radius.md};
  opacity: ${({ $selected }) => ($selected ? 1 : 0.72)};
  transition:
    border-color ${motion.fast},
    opacity ${motion.fast};

  &:hover {
    opacity: 1;
  }

  ${({ $selected }) =>
    !$selected &&
    css`
      &:hover {
        border-color: ${colors.border};
      }
    `}
`;
