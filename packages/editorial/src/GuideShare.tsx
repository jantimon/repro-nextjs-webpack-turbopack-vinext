import { useState } from "react";
import { styled } from "@yak/react";
import type { Guide } from "@example/data";
import { spacing, visuallyHidden } from "@example/theme";
import { Icon, IconButton } from "@example/ui";
import { LazyShareDialog } from "@example/shared";

type GuideShareProps = { guide: Guide };

export function GuideShare({ guide }: GuideShareProps) {
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <Toolbar aria-labelledby="guide-share-title">
      <h2 id="guide-share-title">Share this guide</h2>
      <IconButton icon={<Icon name="share" />} label="Share" onClick={() => setShareOpen(true)} />
      <IconButton icon={<Icon name="print" />} label="Print guide" onClick={() => window.print()} />
      {shareOpen && (
        <LazyShareDialog
          url={`/guides/${guide.slug}`}
          title={guide.title}
          onClose={() => setShareOpen(false)}
        />
      )}
    </Toolbar>
  );
}

const Toolbar = styled.section`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  padding-block: ${spacing.md};

  & > h2 {
    ${visuallyHidden};
  }
`;
