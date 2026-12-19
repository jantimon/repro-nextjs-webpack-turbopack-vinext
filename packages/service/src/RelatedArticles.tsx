import { styled } from "@yak/react";
import { spacing, surface } from "@example/theme";
import { TextLink } from "@example/ui";
import { getHelpTopic, type HelpTopic } from "./helpArticles";

type RelatedArticlesProps = { topic: HelpTopic };

export function RelatedArticles({ topic }: RelatedArticlesProps) {
  const related = topic.related
    .map((id) => getHelpTopic(id))
    .filter((entry): entry is HelpTopic => entry !== undefined);

  if (related.length === 0) {
    return null;
  }

  return (
    <Wrapper aria-labelledby="related-articles-title">
      <h2 id="related-articles-title">Related articles</h2>
      <ul>
        {related.map((entry) => (
          <li key={entry.id}>
            <TextLink href={`/help/${entry.id}`} withArrow>
              {entry.title}
            </TextLink>
            <p>{entry.summary}</p>
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.md};
  margin-block: ${spacing.xl};
  padding: ${spacing.lg};

  ul {
    display: grid;
    gap: ${spacing.md};
  }
`;
