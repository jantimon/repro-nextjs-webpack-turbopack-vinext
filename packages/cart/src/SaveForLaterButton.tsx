import { styled } from "@yak/react";
import { useCart } from "@example/data";
import { colors, focusRing, fontSize, resetButton, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { readSavedForLater, writeSavedForLater } from "./savedForLaterStorage";

type SaveForLaterButtonProps = { productSlug: string; compact?: boolean };

export function SaveForLaterButton({ productSlug, compact = false }: SaveForLaterButtonProps) {
  const { setQuantity } = useCart();

  const save = () => {
    const saved = readSavedForLater();
    if (!saved.includes(productSlug)) {
      writeSavedForLater([productSlug, ...saved]);
    }
    setQuantity(productSlug, 0);
  };

  return (
    <SaveButton type="button" aria-label={compact ? "Save for later" : undefined} onClick={save}>
      <Icon name="heart" size={18} />
      {!compact && "Save for later"}
    </SaveButton>
  );
}

const SaveButton = styled.button`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  &:hover {
    color: ${colors.primary};
  }
`;
