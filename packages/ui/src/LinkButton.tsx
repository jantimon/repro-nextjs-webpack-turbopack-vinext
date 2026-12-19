import Link from "next/link";
import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";

type Variant = "primary" | "secondary";

type LinkButtonProps = { href: string; variant?: Variant; children: ReactNode };

export function LinkButton({ href, variant = "primary", children }: LinkButtonProps) {
  return (
    <StyledLink href={href} $variant={variant}>
      {children}
    </StyledLink>
  );
}

const StyledLink = styled(Link)<{ $variant: Variant }>`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid transparent;
  border-radius: ${radius.pill};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  text-decoration: none;
  transition: background-color ${motion.fast};

  ${({ $variant }) =>
    $variant === "primary"
      ? css`
          background: ${colors.primary};
          color: ${colors.textInverse};
          &:hover {
            background: ${colors.primaryHover};
          }
        `
      : css`
          background: ${colors.surface};
          border-color: ${colors.borderStrong};
          color: ${colors.text};
          &:hover {
            border-color: ${colors.text};
          }
        `}
`;
