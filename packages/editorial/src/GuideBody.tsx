import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  layout,
  lineHeight,
  spacing,
} from "@example/theme";
import { type GuideBlock, type GuideSection, getGuideContent } from "./editorialContent";
import { GuideImage } from "./GuideImage";
import { GuideProductMention } from "./GuideProductMention";
import { GuideTipBox } from "./GuideTipBox";

type GuideBodyProps = { guideSlug: string };

export function GuideBody({ guideSlug }: GuideBodyProps) {
  const content = getGuideContent(guideSlug);
  if (!content) {
    return (
      <Article>
        <p>This guide is being updated. Please check back soon.</p>
      </Article>
    );
  }

  const mentionCount = content.sections
    .flatMap((section) => section.blocks)
    .filter((block) => block.kind === "product").length;

  return (
    <Article>
      {content.sections.map((section, index) => (
        <Section key={section.id} section={section} number={index + 1} />
      ))}
      {mentionCount > 0 && (
        <Disclosure>
          We mention {mentionCount} {mentionCount === 1 ? "product" : "products"} in this guide. Our
          editors choose them; brands do not pay to appear.
        </Disclosure>
      )}
    </Article>
  );
}

function Section({ section, number }: { section: GuideSection; number: number }) {
  return (
    <SectionBlock id={section.id} aria-labelledby={`${section.id}-heading`}>
      <SectionHeading id={`${section.id}-heading`}>
        <a href={`#${section.id}`} aria-label={`Link to section ${number}`}>
          {number}
        </a>
        {section.heading}
      </SectionHeading>
      {section.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </SectionBlock>
  );
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "tip":
      return (
        <GuideTipBox title={block.title} tone={block.tone}>
          {block.text}
        </GuideTipBox>
      );
    case "figure":
      return <GuideImage caption={block.caption} category={block.category} ratio={block.ratio} />;
    case "product":
      return (
        <GuideProductMention
          productSlug={block.productSlug}
          season={block.season}
          note={block.note}
        />
      );
  }
}

const Article = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxl};
  max-width: 72ch;
  padding-block: ${spacing.xl};
  color: ${colors.text};
  font-size: ${fontSize.md};
  line-height: ${lineHeight.normal};

  ${breakpoints.lg} {
    padding-block: ${spacing.xxxl};
    font-size: ${fontSize.lg};
  }
`;

const SectionBlock = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  scroll-margin-top: calc(${layout.headerHeight} + ${spacing.lg});

  & > p {
    margin: 0;
  }
`;

const SectionHeading = styled.h2`
  display: flex;
  align-items: baseline;
  gap: ${spacing.sm};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  & > a {
    ${focusRing};
    color: ${colors.primary};
    font-size: ${fontSize.md};
    text-decoration: none;
  }

  & > a:hover {
    text-decoration: underline;
  }

  ${breakpoints.md} {
    font-size: ${fontSize.xxl};
  }
`;

const Disclosure = styled.p`
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.border};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
