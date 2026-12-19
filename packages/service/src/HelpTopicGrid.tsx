import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Grid } from "@example/ui";
import { helpTopics } from "./helpArticles";
import { HelpTopicCard } from "./HelpTopicCard";

export function HelpTopicGrid() {
  return (
    <Wrapper aria-labelledby="help-topics-title">
      <h2 id="help-topics-title">Browse by topic</h2>
      <Grid $columns={3} $gap="md">
        {helpTopics.map((topic) => (
          <HelpTopicCard key={topic.id} topic={topic} />
        ))}
      </Grid>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.md};
  margin-block: ${spacing.xl};

  ${breakpoints.lg} {
    gap: ${spacing.lg};
    margin-block: ${spacing.xxl};
  }
`;
