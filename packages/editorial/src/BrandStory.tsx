import { useState } from "react";
import { css, styled } from "@yak/react";
import type { Brand } from "@example/data";
import { focusRing, fontSize, fontWeight, lineHeight, resetButton, spacing } from "@example/theme";
import { getBrandContent } from "./editorialContent";
import { LazyBrandStoryDialog } from "./LazyBrandStoryDialog";

type BrandStoryProps = { brand: Brand };

export function BrandStory({ brand }: BrandStoryProps) {
  const content = getBrandContent(brand.slug);
  const [open, setOpen] = useState(false);

  if (!content) {
    return null;
  }
  const hasMore = content.story.length > 0 || content.timeline.length > 0;

  return (
    <Section aria-labelledby="brand-story-title">
      <h2 id="brand-story-title">The {brand.name} story</h2>
      <p>{content.teaser}</p>
      {hasMore && (
        <ReadMore type="button" $pressed={open} onClick={() => setOpen(true)}>
          Read the story
        </ReadMore>
      )}
      {open && <LazyBrandStoryDialog brandSlug={brand.slug} onClose={() => setOpen(false)} />}
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.sm};
  max-width: 64ch;
  padding-block: ${spacing.xl};
  line-height: ${lineHeight.normal};

  & > h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }
`;

const ReadMore = styled.button<{ $pressed: boolean }>`
  ${resetButton};
  ${focusRing};
  font-weight: ${fontWeight.bold};
  text-decoration: underline;
  text-underline-offset: 3px;

  ${({ $pressed }) =>
    $pressed &&
    css`
      text-decoration-thickness: 2px;
    `}
`;
