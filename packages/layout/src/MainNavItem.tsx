import Link from "next/link";
import type { KeyboardEvent } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";

type MainNavItemProps = {
  label: string;
  href: string;
  active?: boolean;
  expanded?: boolean;
  highlight?: boolean;
  onOpen?: () => void;
};

export function MainNavItem({
  label,
  href,
  active = false,
  expanded = false,
  highlight = false,
  onOpen,
}: MainNavItemProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLAnchorElement>) {
    if (event.key === "ArrowDown" && onOpen) {
      event.preventDefault();
      onOpen();
    }
  }

  return (
    <li onMouseEnter={onOpen}>
      <ItemLink
        href={href}
        aria-current={active ? "page" : undefined}
        aria-expanded={onOpen ? expanded : undefined}
        onKeyDown={handleKeyDown}
        $active={active || expanded}
        $highlight={highlight}
      >
        {label}
        {onOpen && <Icon name="chevronDown" size={14} />}
      </ItemLink>
    </li>
  );
}

const ItemLink = styled(Link)<{ $active: boolean; $highlight: boolean }>`
  ${focusRing};
  display: flex;
  align-items: center;
  gap: ${spacing.xxs};
  padding: ${spacing.md} ${spacing.sm};
  border-bottom: 2px solid transparent;
  color: ${({ $highlight }) => ($highlight ? colors.sale : colors.text)};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
  transition: border-color ${motion.fast};

  ${breakpoints.hover} {
    &:hover {
      border-bottom-color: ${({ $active }) => ($active ? colors.primary : colors.borderStrong)};
    }
  }

  ${({ $active }) =>
    $active &&
    css`
      border-bottom-color: ${colors.primary};
      color: ${colors.primary};
    `}
`;
