import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, radius, resetButton } from "@example/theme";
import { Icon } from "./Icon";

type Size = "sm" | "md";

type QuantityStepperProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  size?: Size;
};

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  size = "md",
}: QuantityStepperProps) {
  const update = (next: number) => onChange(Math.min(Math.max(next, min), max));

  return (
    <Group role="group" aria-label="Quantity" $size={size}>
      <Step
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => update(value - 1)}
      >
        <Icon name="minus" size={16} />
      </Step>
      <Value
        type="number"
        inputMode="numeric"
        aria-label="Quantity"
        min={min}
        max={max}
        value={value}
        onChange={(event) => {
          const parsed = Number.parseInt(event.target.value, 10);
          if (!Number.isNaN(parsed)) {
            update(parsed);
          }
        }}
      />
      <Step
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => update(value + 1)}
      >
        <Icon name="plus" size={16} />
      </Step>
    </Group>
  );
}

const Group = styled.div<{ $size: Size }>`
  display: inline-flex;
  align-items: stretch;
  height: 40px;
  overflow: hidden;
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.pill};
  background: ${colors.surface};

  ${({ $size }) =>
    $size === "sm" &&
    css`
      height: 32px;
      font-size: ${fontSize.sm};
    `}
`;

const Step = styled.button`
  ${resetButton};
  ${focusRing};
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  color: ${colors.text};

  &:hover:not(:disabled) {
    background: ${colors.surfaceRaised};
  }

  &:disabled {
    color: ${colors.textMuted};
    cursor: not-allowed;
  }
`;

const Value = styled.input`
  ${focusRing};
  width: 3ch;
  border: 0;
  background: transparent;
  color: ${colors.text};
  font: inherit;
  font-weight: ${fontWeight.bold};
  text-align: center;
  appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    appearance: none;
  }
`;
