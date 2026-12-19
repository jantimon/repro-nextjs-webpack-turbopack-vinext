import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { Notice } from "@example/ui";
import type { HelpTopic } from "./helpArticles";
import { HelpSteps } from "./HelpSteps";
import { LazyVideoGuideDialog } from "./LazyVideoGuideDialog";

type HelpArticleProps = { topic: HelpTopic };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function HelpArticle({ topic }: HelpArticleProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <Article aria-labelledby="help-article-title">
      <Header>
        <h2 id="help-article-title">{topic.title}</h2>
        <p>{topic.intro}</p>
      </Header>

      {topic.sections.length > 2 && (
        <nav aria-label="On this page">
          <ul>
            {topic.sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${slugify(section.heading)}`}>{section.heading}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {topic.sections.map((section) => (
        <Section key={section.heading} aria-labelledby={slugify(section.heading)}>
          <h3 id={slugify(section.heading)}>{section.heading}</h3>
          <p>{section.body}</p>
          {section.steps && <HelpSteps steps={section.steps} />}
          {section.note && <Notice tone={section.note.tone}>{section.note.text}</Notice>}
        </Section>
      ))}

      {topic.video && (
        <WatchButton type="button" onClick={() => setVideoOpen(true)}>
          <span aria-hidden="true">▶</span>
          Watch how: {topic.video.title}
          <small>{formatDuration(topic.video.durationSeconds)}</small>
        </WatchButton>
      )}
      {videoOpen && topic.video && (
        <LazyVideoGuideDialog
          title={topic.video.title}
          chapters={topic.video.chapters}
          onClose={() => setVideoOpen(false)}
        />
      )}
    </Article>
  );
}

const Article = styled.article`
  display: grid;
  gap: ${spacing.xl};
  max-width: 720px;
  line-height: ${lineHeight.normal};

  > nav {
    padding: ${spacing.md} ${spacing.lg};
    border-left: 3px solid ${colors.primary};
    background: ${colors.surfaceRaised};
    font-size: ${fontSize.sm};
  }

  > nav a {
    ${focusRing};
    color: ${colors.primary};
  }

  ${breakpoints.lg} {
    gap: ${spacing.xxl};
  }
`;

const Header = styled.header`
  h2 {
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  p {
    margin-top: ${spacing.sm};
    color: ${colors.textMuted};
    font-size: ${fontSize.lg};
  }
`;

const Section = styled.section`
  display: grid;
  gap: ${spacing.sm};
  scroll-margin-top: ${spacing.xxxl};

  h3 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;

const WatchButton = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font: inherit;
  font-weight: ${fontWeight.medium};
  cursor: pointer;

  small {
    color: ${colors.textMuted};
  }
`;
