import Link from "next/link";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, motion, spacing } from "@example/theme";
import { Card, Icon, type IconName } from "@example/ui";

type OverviewCardProps = {
  icon: IconName;
  title: string;
  countLine: string;
  href: string;
};

export function OverviewCard({ icon, title, countLine, href }: OverviewCardProps) {
  return (
    <Card $interactive>
      <Icon name={icon} size={28} />
      <h3>
        <Link href={href}>{title}</Link>
      </h3>
      <Count>{countLine}</Count>
      <Arrow aria-hidden="true">
        <Icon name="chevronRight" />
      </Arrow>
    </Card>
  );
}

const Count = styled.p`
  margin: ${spacing.xxs} 0 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Arrow = styled.span`
  position: absolute;
  top: ${spacing.md};
  right: ${spacing.md};
  color: ${colors.primary};
  transition: transform ${motion.fast};

  ${breakpoints.hover} {
    ${Card}:hover & {
      transform: translateX(4px);
    }
  }
`;
