import Link from "next/link";
import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { Tabs } from "@example/ui";
import { activityTopics, type NavTopic, seasonTopics } from "./navigation";

function TopicList({ topics }: { topics: NavTopic[] }) {
  return (
    <TopicGrid>
      {topics.map((topic) => (
        <li key={topic.label}>
          <strong>{topic.label}</strong>
          <ul>
            {topic.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </TopicGrid>
  );
}

export function MegaMenuActivityTabs() {
  return (
    <Tabs
      defaultTabId="activity"
      tabs={[
        { id: "activity", label: "By activity", content: <TopicList topics={activityTopics} /> },
        { id: "season", label: "By season", content: <TopicList topics={seasonTopics} /> },
      ]}
    />
  );
}

const TopicGrid = styled.ul`
  display: grid;
  gap: ${spacing.md};
  padding-top: ${spacing.sm};
  font-size: ${fontSize.sm};

  strong {
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.xl} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
