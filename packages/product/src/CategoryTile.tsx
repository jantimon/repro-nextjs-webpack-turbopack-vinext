import Link from "next/link";
import { styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { colors, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";
import { Card } from "@example/ui";
import { CategoryIcon } from "./CategoryIcon";

type CategoryTileProps = { title: string; href: string; categoryId: CategoryId };

export function CategoryTile({ title, href, categoryId }: CategoryTileProps) {
  return (
    <Card $interactive>
      <IconWrap $tint={`var(--category-${categoryId})`}>
        <CategoryIcon category={categoryId} />
      </IconWrap>
      <Title href={href}>{title}</Title>
    </Card>
  );
}

const IconWrap = styled.span<{ $tint: string }>`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: ${spacing.sm};
  border-radius: ${radius.pill};
  background: ${({ $tint }) => $tint};
  transition: transform ${motion.normal};

  ${Card}:hover & {
    transform: translateY(-4px) rotate(-4deg);
  }
`;

const Title = styled(Link)`
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
`;
