import { css, styled } from "@yak/react";
import { focusRing, motion, radius, resetButton } from "@example/theme";

type ColorOptionProps = {
  name: string;
  swatch: string;
  selected: boolean;
  onSelect: () => void;
};

export function ColorOption({ name, swatch, selected, onSelect }: ColorOptionProps) {
  return (
    <Swatch
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={name}
      title={name}
      $swatch={swatch}
      $selected={selected}
      onClick={onSelect}
    />
  );
}

const Swatch = styled.button<{ $swatch: string; $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  aspect-ratio: 1;
  width: 100%;
  border-radius: ${radius.pill};
  background: ${({ $swatch }) => $swatch};
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.12);
  transition: outline-offset ${motion.fast};

  ${({ $selected }) =>
    $selected &&
    css`
      outline: 2px solid currentColor;
      outline-offset: 2px;
    `}
`;
