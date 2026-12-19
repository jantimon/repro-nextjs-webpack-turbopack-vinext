import type { ButtonHTMLAttributes, ReactNode } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  spacing,
} from "@example/theme";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  icon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <StyledButton type={type} $variant={variant} $size={size} $fullWidth={fullWidth} {...rest}>
      {icon}
      {children}
    </StyledButton>
  );
}

const sizePadding: Record<Size, string> = {
  sm: `${spacing.xs} ${spacing.md}`,
  md: `${spacing.sm} ${spacing.lg}`,
  lg: `${spacing.md} ${spacing.xl}`,
};

const StyledButton = styled.button<{ $variant: Variant; $size: Size; $fullWidth: boolean }>`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  padding: ${({ $size }) => sizePadding[$size]};
  border: 1px solid transparent;
  border-radius: ${radius.pill};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  cursor: pointer;
  transition:
    background-color ${motion.fast},
    border-color ${motion.fast};

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}

  ${({ $variant }) => {
    switch ($variant) {
      case "primary":
        return css`
          background: ${colors.primary};
          color: ${colors.textInverse};
          &:hover {
            background: ${colors.primaryHover};
          }
        `;
      case "secondary":
        return css`
          background: ${colors.surface};
          border-color: ${colors.borderStrong};
          color: ${colors.text};
          &:hover {
            border-color: ${colors.text};
          }
        `;
      case "ghost":
        return css`
          background: transparent;
          color: ${colors.primary};
          &:hover {
            background: ${colors.primarySubtle};
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;
