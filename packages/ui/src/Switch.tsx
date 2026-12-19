import { useId } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, motion, radius, spacing, visuallyHidden } from "@example/theme";

type SwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string;
};

export function Switch({ label, checked, onChange, hint }: SwitchProps) {
  const hintId = useId();
  return (
    <Row>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        aria-describedby={hint ? hintId : undefined}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>
        {label}
        {hint && <small id={hintId}>{hint}</small>}
      </span>
      <Track aria-hidden="true" $checked={checked} />
    </Row>
  );
}

const Row = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  cursor: pointer;

  & > input {
    ${visuallyHidden};
  }

  & > span > small {
    display: block;
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  & > input:focus-visible ~ i {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }
`;

const Track = styled.i<{ $checked: boolean }>`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 24px;
  border-radius: ${radius.pill};
  background: ${colors.borderStrong};
  transition: background-color ${motion.fast};

  &::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: ${radius.pill};
    background: ${colors.surface};
    transition: transform ${motion.fast};
  }

  ${({ $checked }) =>
    $checked &&
    css`
      background: ${colors.primary};

      &::after {
        transform: translateX(16px);
      }
    `}
`;
