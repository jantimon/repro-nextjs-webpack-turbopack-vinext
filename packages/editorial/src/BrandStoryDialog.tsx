import { styled } from "@yak/react";
import { brands } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, lineHeight, spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import { BrandTimeline } from "./BrandTimeline";
import { getBrandContent } from "./editorialContent";

type BrandStoryDialogProps = { onClose: () => void; brandSlug: string };

export default function BrandStoryDialog({ onClose, brandSlug }: BrandStoryDialogProps) {
  const brand = brands.find((entry) => entry.slug === brandSlug);
  const content = getBrandContent(brandSlug);
  if (!brand || !content) {
    return null;
  }
  const years = new Date().getFullYear() - brand.founded;

  return (
    <Dialog open onClose={onClose} title={`The ${brand.name} story`} size="lg">
      <Layout>
        <Story>
          {content.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <small>
            {years} years since {brand.founded}. {brand.tagline}
          </small>
        </Story>
        <div>
          <h3>Milestones</h3>
          <BrandTimeline entries={content.timeline} />
        </div>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  & h3 {
    margin-bottom: ${spacing.md};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  }
`;

const Story = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  line-height: ${lineHeight.normal};

  & > small {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
