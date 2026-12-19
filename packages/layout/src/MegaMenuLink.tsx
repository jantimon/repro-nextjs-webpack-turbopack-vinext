import Link from "next/link";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Badge } from "@example/ui";
import type { NavLink } from "./navigation";

export function MegaMenuLink({ link }: { link: NavLink }) {
  return (
    <Item href={link.href} $overview={link.isOverview ?? false}>
      {link.label}
      {link.isNew && <Badge tone="accent">New</Badge>}
    </Item>
  );
}

const Item = styled(Link)<{ $overview: boolean }>`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.xxs} 0;
  border-radius: ${radius.sm};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  ${breakpoints.hover} {
    &:hover {
      color: ${colors.primary};
      text-decoration: underline;
    }
  }

  ${({ $overview }) =>
    $overview &&
    css`
      margin-top: ${spacing.xs};
      color: ${colors.primary};
      font-weight: ${fontWeight.bold};
    `}
`;
