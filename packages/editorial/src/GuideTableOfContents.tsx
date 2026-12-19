import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  layout,
  spacing,
} from "@example/theme";
import { getGuideContent } from "./editorialContent";

type GuideTableOfContentsProps = { guideSlug: string };

export function GuideTableOfContents({ guideSlug }: GuideTableOfContentsProps) {
  const sections = getGuideContent(guideSlug)?.sections ?? [];
  if (sections.length < 2) {
    return null;
  }

  return (
    <Nav aria-label="In this guide">
      <h2>In this guide</h2>
      <ol>
        {sections.map((section, index) => (
          <li key={section.id}>
            <Entry href={`#${section.id}`} $first={index === 0}>
              {section.heading}
            </Entry>
          </li>
        ))}
      </ol>
    </Nav>
  );
}

const Nav = styled.nav`
  padding-block: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  & > h2 {
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
    text-transform: uppercase;
  }

  & > ol {
    margin-top: ${spacing.sm};
    padding-left: ${spacing.lg};
  }

  ${breakpoints.lg} {
    position: sticky;
    top: calc(${layout.headerHeight} + ${spacing.lg});
    border-bottom: 0;
  }
`;

const Entry = styled.a<{ $first: boolean }>`
  ${focusRing};
  display: block;
  padding-block: ${spacing.xs};
  color: ${colors.textMuted};
  text-decoration: none;

  &:hover {
    color: ${colors.primary};
  }

  ${({ $first }) =>
    $first &&
    css`
      color: ${colors.text};
      font-weight: ${fontWeight.medium};
    `}
`;
