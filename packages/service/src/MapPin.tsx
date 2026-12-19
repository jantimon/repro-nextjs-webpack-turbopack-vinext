import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, motion, shadow } from "@example/theme";

type MapPinProps = {
  name: string;
  x: number;
  y: number;
  active: boolean;
  onSelect: () => void;
};

export function MapPin({ name, x, y, active, onSelect }: MapPinProps) {
  return (
    <Pin
      type="button"
      $x={x}
      $y={y}
      $active={active}
      aria-pressed={active}
      aria-label={name}
      onClick={onSelect}
    >
      <span>{name.charAt(0)}</span>
    </Pin>
  );
}

const Pin = styled.button<{ $x: number; $y: number; $active: boolean }>`
  position: absolute;
  left: ${({ $x }) => `${$x}%`};
  top: ${({ $y }) => `${$y}%`};
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 2px solid ${colors.surface};
  border-radius: 50% 50% 50% 0;
  background: ${colors.primary};
  box-shadow: ${shadow.sm};
  color: ${colors.textInverse};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  cursor: pointer;
  transform: translate(-50%, -100%) rotate(-45deg);
  transition: transform ${motion.fast};

  span {
    transform: rotate(45deg);
  }

  ${({ $active }) =>
    $active &&
    css`
      z-index: 1;
      background: ${colors.accent};
      box-shadow: ${shadow.md};
      transform: translate(-50%, -100%) rotate(-45deg) scale(1.25);
    `}
`;
