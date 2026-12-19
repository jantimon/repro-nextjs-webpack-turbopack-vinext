import { styled } from "@yak/react";
import { getCategory, type Guide } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  pagePadding,
  spacing,
} from "@example/theme";
import { Avatar } from "@example/ui";
import { getAuthor, getGuideContent } from "./editorialContent";
import { ReadingProgress } from "./ReadingProgress";

type GuideArticleHeaderProps = { guide: Guide };

export function GuideArticleHeader({ guide }: GuideArticleHeaderProps) {
  const content = getGuideContent(guide.slug);
  const author = content ? getAuthor(content.author) : undefined;
  const category = getCategory(guide.category);

  return (
    <Band $tint={`var(--category-${guide.category})`}>
      <ReadingProgress label={`Reading progress: ${guide.title}`} />
      <Eyebrow>{category?.name ?? "Guide"}</Eyebrow>
      <h2>{guide.title}</h2>
      <p>{guide.summary}</p>
      <Byline>
        {author && <Avatar name={author.name} size="sm" />}
        <span>
          {author ? <strong>{author.name}</strong> : "Cairnline team"}
          {author && ` · ${author.role}`}
        </span>
        <span>{guide.readingMinutes} min read</span>
        {content && <span>{content.updatedLabel}</span>}
      </Byline>
    </Band>
  );
}

const Band = styled.header<{ $tint: string }>`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding-block: ${spacing.xl};
  background: ${({ $tint }) => $tint};

  & > h2 {
    max-width: 24ch;
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & > p {
    max-width: 60ch;
    color: ${colors.textMuted};
    font-size: ${fontSize.lg};
  }

  ${breakpoints.md} {
    padding-block: ${spacing.xxxl};

    & > h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const Eyebrow = styled.span`
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const Byline = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  margin-top: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & strong {
    color: ${colors.text};
  }

  ${breakpoints.md} {
    margin-top: ${spacing.md};
  }
`;
