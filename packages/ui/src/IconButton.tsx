import type { ButtonHTMLAttributes, ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, motion, radius, resetButton } from "@example/theme";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  label: string;
  size?: "sm" | "md";
  pressed?: boolean;
};

export function IconButton({
  icon,
  label,
  size = "md",
  pressed,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <Round
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      $size={size}
      $pressed={pressed === true}
      {...rest}
    >
      {icon}
    </Round>
  );
}

const Round = styled.button<{ $size: "sm" | "md"; $pressed: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-grid;
  place-items: center;
  width: ${({ $size }) => ($size === "sm" ? "32px" : "40px")};
  height: ${({ $size }) => ($size === "sm" ? "32px" : "40px")};
  border-radius: ${radius.pill};
  color: ${colors.text};
  transition: background-color ${motion.fast};

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $pressed }) =>
    $pressed &&
    css`
      color: ${colors.sale};
      background: ${colors.dangerSubtle};
    `}

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
