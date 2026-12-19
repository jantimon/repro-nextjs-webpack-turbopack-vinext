import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  pagePadding,
  spacing,
} from "@example/theme";
import { getStoryContent, type StoryBlock } from "./editorialContent";
import { GuideImage } from "./GuideImage";
import { PullQuote } from "./PullQuote";

type StoryBodyProps = { storyId: string };

export function StoryBody({ storyId }: StoryBodyProps) {
  const content = getStoryContent(storyId);
  if (!content) {
    return null;
  }
  const [lead, ...rest] = content.blocks;

  return (
    <Article>
      {lead?.kind === "paragraph" ? <Lead>{lead.text}</Lead> : lead && <Block block={lead} />}
      {rest.map((block, index) => (
        <Block key={index} block={block} />
      ))}
      <End aria-hidden="true">◆</End>
    </Article>
  );
}

function Block({ block }: { block: StoryBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "quote":
      return <PullQuote quote={block.text} attribution={block.attribution} />;
    case "figure":
      return <GuideImage caption={block.caption} category={block.category} />;
  }
}

const Article = styled.article`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  max-width: 72ch;
  padding-block: ${spacing.xl};
  color: ${colors.text};
  font-size: ${fontSize.md};
  line-height: ${lineHeight.normal};

  ${breakpoints.md} {
    padding-block: ${spacing.xxxl};
    font-size: ${fontSize.lg};
  }
`;

const Lead = styled.p`
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.medium};

  &::first-letter {
    float: left;
    margin-right: ${spacing.sm};
    color: ${colors.primary};
    font-size: 3.4em;
    font-weight: ${fontWeight.bold};
    line-height: 0.9;
  }

  ${breakpoints.md} {
    font-size: ${fontSize.xl};
  }
`;

const End = styled.span`
  align-self: center;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
