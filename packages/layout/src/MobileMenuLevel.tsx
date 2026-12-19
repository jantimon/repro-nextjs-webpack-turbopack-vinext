import Link from "next/link";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Accordion } from "@example/ui";
import type { NavEntry } from "./navigation";

type MobileMenuLevelProps = {
  entries: NavEntry[];
  activeId?: string;
};

export function MobileMenuLevel({ entries, activeId }: MobileMenuLevelProps) {
  const items = entries.map((entry) => ({
    id: entry.id,
    title: entry.label,
    content: (
      <Links>
        {entry.columns
          .flatMap((column) => column.links)
          .map((link) => (
            <li key={link.href}>
              <LevelLink href={link.href} $emphasis={link.isOverview ?? false}>
                {link.label}
                {link.isNew && " · New"}
              </LevelLink>
            </li>
          ))}
      </Links>
    ),
  }));

  return <Accordion items={items} defaultOpenId={activeId} />;
}

const Links = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  padding-bottom: ${spacing.sm};
`;

const LevelLink = styled(Link)<{ $emphasis: boolean }>`
  ${focusRing};
  display: block;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  color: ${({ $emphasis }) => ($emphasis ? colors.primary : colors.text)};
  font-size: ${fontSize.sm};
  font-weight: ${({ $emphasis }) => ($emphasis ? fontWeight.bold : fontWeight.regular)};

  &:active {
    background: ${colors.primarySubtle};
  }
`;
