import Link from "next/link";
import { styled } from "@yak/react";
import type { Guide } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  motion,
  radius,
  spacing,
} from "@example/theme";
import { Card } from "@example/ui";

type GuideTeaserProps = { guide: Guide; compact?: boolean };

export function GuideTeaser({ guide, compact = false }: GuideTeaserProps) {
  return (
    <Card $interactive>
      <Tint $tint={`var(--category-${guide.category})`} $compact={compact}>
        Guide
      </Tint>
      <Title href={`/guides/${guide.slug}`}>{guide.title}</Title>
      {!compact && <p>{guide.summary}</p>}
      <Footer>
        {guide.readingMinutes} min read
        <span aria-hidden="true">→</span>
      </Footer>
    </Card>
  );
}

const Tint = styled.div<{ $tint: string; $compact: boolean }>`
  display: flex;
  align-items: flex-end;
  height: ${({ $compact }) => ($compact ? "56px" : "120px")};
  margin-bottom: ${spacing.md};
  padding: ${spacing.sm};
  border-radius: ${radius.sm};
  background: ${({ $tint }) => $tint};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  text-transform: uppercase;

  ${breakpoints.md} {
    height: ${({ $compact }) => ($compact ? "64px" : "160px")};
  }
`;

const Title = styled(Link)`
  margin-bottom: ${spacing.xs};
  color: ${colors.text};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
`;

const Footer = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  margin-top: auto;
  padding-top: ${spacing.sm};
  color: ${colors.primary};
  font-size: ${fontSize.sm};

  span {
    transition: transform ${motion.normal};
  }

  ${Card}:hover & span {
    transform: translateX(4px);
  }
`;
