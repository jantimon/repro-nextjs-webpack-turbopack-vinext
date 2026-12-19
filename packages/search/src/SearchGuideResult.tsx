import { styled } from "@yak/react";
import type { Guide } from "@example/data";
import { GuideTeaser } from "@example/product";
import { colors, fontSize, lineClamp2, spacing } from "@example/theme";
import { QueryHighlight } from "./QueryHighlight";

type SearchGuideResultProps = { guide: Guide; query: string };

export function SearchGuideResult({ guide, query }: SearchGuideResultProps) {
  return (
    <Item>
      <GuideTeaser guide={guide} compact />
      <Snippet>
        <QueryHighlight text={`${guide.title}: ${guide.summary}`} query={query} />
      </Snippet>
    </Item>
  );
}

const Item = styled.li`
  display: grid;
  gap: ${spacing.xs};
`;

const Snippet = styled.p`
  ${lineClamp2};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${Item}:hover & {
    color: ${colors.text};
  }
`;
