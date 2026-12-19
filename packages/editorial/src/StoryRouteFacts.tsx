import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { DefinitionList } from "@example/ui";
import { getStoryContent } from "./editorialContent";

type StoryRouteFactsProps = { storyId: string };

export function StoryRouteFacts({ storyId }: StoryRouteFactsProps) {
  const facts = getStoryContent(storyId)?.facts;
  if (!facts) {
    return null;
  }
  const perDay = Math.round(facts.distanceKm / facts.days);

  return (
    <Box aria-labelledby="route-facts-title">
      <Title id="route-facts-title">The route</Title>
      <DefinitionList
        dense
        items={[
          { term: "Distance", value: `${facts.distanceKm} km (about ${perDay} km a day)` },
          { term: "Ascent", value: `${facts.ascentMeters.toLocaleString("en-GB")} m` },
          { term: "Days", value: facts.days },
          { term: "Difficulty", value: facts.difficulty },
        ]}
      />
    </Box>
  );
}

const Box = styled.section`
  max-width: 72ch;
  margin-block: ${spacing.xl};
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;

const Title = styled.h2`
  margin-bottom: ${spacing.md};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
`;
