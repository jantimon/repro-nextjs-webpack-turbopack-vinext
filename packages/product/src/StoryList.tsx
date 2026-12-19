import { styled } from "@yak/react";
import type { Story } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { StoryCard } from "./StoryCard";

type StoryListProps = { stories: Story[]; title: string };

export function StoryList({ stories, title }: StoryListProps) {
  if (stories.length === 0) {
    return null;
  }

  return (
    <section aria-label={title}>
      <h2>{title}</h2>
      <List>
        {stories.map((story) => (
          <li key={story.id}>
            <StoryCard story={story} />
          </li>
        ))}
      </List>
    </section>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.lg};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.lg};
  }
`;
