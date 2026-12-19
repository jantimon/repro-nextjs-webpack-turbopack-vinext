import Link from "next/link";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { helpTopics, type HelpTopicId } from "./helpArticles";

type HelpSideNavProps = { current: HelpTopicId };

export function HelpSideNav({ current }: HelpSideNavProps) {
  return (
    <Nav aria-label="Help topics">
      <ul>
        {helpTopics.map((topic) => (
          <li key={topic.id}>
            <TopicLink
              href={`/help/${topic.id}`}
              aria-current={topic.id === current ? "page" : undefined}
              $current={topic.id === current}
            >
              {topic.title}
            </TopicLink>
          </li>
        ))}
      </ul>
    </Nav>
  );
}

const Nav = styled.nav`
  font-size: ${fontSize.sm};

  ul {
    display: grid;
    gap: ${spacing.xxs};
  }
`;

const TopicLink = styled(Link)<{ $current: boolean }>`
  ${focusRing};
  display: block;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  color: ${colors.text};
  text-decoration: none;

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $current }) =>
    $current &&
    css`
      background: ${colors.primarySubtle};
      color: ${colors.primary};
      font-weight: ${fontWeight.bold};
    `}
`;
