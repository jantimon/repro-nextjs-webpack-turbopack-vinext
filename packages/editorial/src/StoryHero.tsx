import { styled } from "@yak/react";
import { getProduct, type Story } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  pagePadding,
  spacing,
} from "@example/theme";
import { getStoryContent } from "./editorialContent";

type StoryHeroProps = { story: Story };

const tagTints: Record<Story["tag"], string> = {
  "Trip report": colors.primarySubtle,
  "How-to": colors.accentSubtle,
  Interview: colors.surfaceRaised,
  "Gear test": colors.warningSubtle,
};

const tagColors: Record<Story["tag"], string> = {
  "Trip report": colors.primary,
  "How-to": colors.accent,
  Interview: colors.text,
  "Gear test": colors.warning,
};

export function StoryHero({ story }: StoryHeroProps) {
  const content = getStoryContent(story.id);
  const firstProduct = story.productSlugs.map((slug) => getProduct(slug)).find(Boolean);
  const tint = firstProduct ? `var(--category-${firstProduct.category})` : tagTints[story.tag];

  return (
    <Hero $tint={tint}>
      <Inner>
        <Tag $color={tagColors[story.tag]}>{story.tag}</Tag>
        <h2>{story.title}</h2>
        {content && <p>{content.intro}</p>}
        <Meta>
          {content && (
            <div>
              <dt>Place</dt>
              <dd>
                {content.place}, {content.region}
              </dd>
            </div>
          )}
          <div>
            <dt>Published</dt>
            <dd>{content?.dateLabel ?? story.dateLabel}</dd>
          </div>
          <div>
            <dt>Words</dt>
            <dd>{story.author}</dd>
          </div>
        </Meta>
      </Inner>
    </Hero>
  );
}

const Hero = styled.header<{ $tint: string }>`
  display: flex;
  align-items: flex-end;
  min-height: 320px;
  padding-block: ${spacing.xl};
  background:
    linear-gradient(to top, ${colors.background} 0%, transparent 60%), ${({ $tint }) => $tint};

  ${breakpoints.md} {
    min-height: 420px;
  }

  ${breakpoints.lg} {
    min-height: 520px;
    padding-block: ${spacing.xxxl};
  }
`;

const Inner = styled.div`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  width: 100%;

  & > h2 {
    max-width: 20ch;
    color: ${colors.text};
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & > p {
    max-width: 56ch;
    color: ${colors.textMuted};
    font-size: ${fontSize.lg};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    & > h2 {
      font-size: ${fontSize.display};
    }

    & > p {
      font-size: ${fontSize.xl};
    }
  }

  ${breakpoints.xl} {
    & > h2 {
      font-size: 48px;
    }
  }
`;

const Tag = styled.span<{ $color: string }>`
  align-self: flex-start;
  padding: ${spacing.xxs} ${spacing.sm};
  border: 1px solid currentColor;
  border-radius: 999px;
  color: ${({ $color }) => $color};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  text-transform: uppercase;
`;

const Meta = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.md} ${spacing.xl};
  margin: ${spacing.sm} 0 0;
  font-size: ${fontSize.sm};

  & dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-transform: uppercase;
  }

  & dd {
    margin: 0;
    color: ${colors.text};
    font-weight: ${fontWeight.medium};
  }
`;
