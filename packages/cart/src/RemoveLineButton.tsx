import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { useCart } from "@example/data";
import { colors, focusRing, fontSize, resetButton, spacing } from "@example/theme";
import { Icon } from "@example/ui";

type RemoveLineButtonProps = { productSlug: string; compact?: boolean };

const undoSeconds = 5;

export function RemoveLineButton({ productSlug, compact = false }: RemoveLineButtonProps) {
  const { setQuantity } = useCart();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) {
      return;
    }
    const timer = window.setTimeout(() => setQuantity(productSlug, 0), undoSeconds * 1000);
    return () => window.clearTimeout(timer);
  }, [pending, productSlug, setQuantity]);

  if (pending) {
    return (
      <span role="status">
        Removed.{" "}
        <ActionButton type="button" onClick={() => setPending(false)}>
          Undo
        </ActionButton>
      </span>
    );
  }

  return (
    <ActionButton
      type="button"
      aria-label={compact ? "Remove" : undefined}
      onClick={() => setPending(true)}
    >
      <Icon name="trash" size={18} />
      {!compact && "Remove"}
    </ActionButton>
  );
}

const ActionButton = styled.button`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  &:hover {
    color: ${colors.danger};
  }
`;
