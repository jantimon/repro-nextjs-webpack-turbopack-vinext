import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";
import { MAX_COMPARED, toggleCompared, useComparedSlugs } from "./compareStore";

type CompareButtonProps = { productSlug: string };

export function CompareButton({ productSlug }: CompareButtonProps) {
  const comparedSlugs = useComparedSlugs();
  const selected = comparedSlugs.includes(productSlug);
  const full = !selected && comparedSlugs.length >= MAX_COMPARED;

  return (
    <Toggle
      type="button"
      aria-pressed={selected}
      disabled={full}
      title={full ? `You can compare up to ${MAX_COMPARED} products` : undefined}
      onClick={() => toggleCompared(productSlug)}
      $selected={selected}
    >
      <span aria-hidden="true">{selected ? "✓" : "+"}</span>
      Compare
    </Toggle>
  );
}

const Toggle = styled.button<{ $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.xs} ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${({ $selected }) =>
    $selected &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
      color: ${colors.primary};
    `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
