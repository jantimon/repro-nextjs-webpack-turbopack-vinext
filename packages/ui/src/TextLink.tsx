import Link from "next/link";
import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontWeight, motion } from "@example/theme";

type TextLinkProps = { href: string; withArrow?: boolean; children: ReactNode };

export function TextLink({ href, withArrow = false, children }: TextLinkProps) {
  return (
    <Anchor href={href} $withArrow={withArrow}>
      {children}
      {withArrow && <span aria-hidden="true">→</span>}
    </Anchor>
  );
}

const Anchor = styled(Link)<{ $withArrow: boolean }>`
  ${focusRing};
  color: ${colors.primary};
  font-weight: ${fontWeight.medium};
  text-decoration: none;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.primaryHover};
    text-decoration: underline;
  }

  ${({ $withArrow }) =>
    $withArrow &&
    css`
      display: inline-flex;
      align-items: center;
      gap: 0.3em;

      & > span {
        transition: transform ${motion.fast};
      }

      &:hover > span {
        transform: translateX(3px);
      }
    `}
`;
