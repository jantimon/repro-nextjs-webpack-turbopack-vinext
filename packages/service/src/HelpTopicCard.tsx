import Link from "next/link";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";
import { Card, Icon } from "@example/ui";
import type { HelpTopic } from "./helpArticles";

type HelpTopicCardProps = { topic: HelpTopic };

export function HelpTopicCard({ topic }: HelpTopicCardProps) {
  return (
    <Card $interactive>
      <IconCircle>
        <Icon name={topic.icon} size={24} />
      </IconCircle>
      <Title href={`/help/${topic.id}`}>{topic.title}</Title>
      <p>{topic.summary}</p>
    </Card>
  );
}

const IconCircle = styled.span`
  display: inline-grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: ${spacing.md};
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
  transition: transform ${motion.normal};

  ${Card}:hover & {
    transform: translateY(-3px) rotate(-6deg);
  }
`;

const Title = styled(Link)`
  ${focusRing};
  color: ${colors.text};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};
  text-decoration: none;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
`;
