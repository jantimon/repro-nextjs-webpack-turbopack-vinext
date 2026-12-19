import { useState } from "react";
import { styled } from "@yak/react";
import { LazyShareDialog } from "@example/shared";
import { breakpoints, fontSize, spacing, truncate } from "@example/theme";
import { Icon, IconButton, Switch } from "@example/ui";

type CompareHeaderProps = {
  productSlugs: string[];
  onlyDifferences: boolean;
  onOnlyDifferencesChange: (onlyDifferences: boolean) => void;
};

export function CompareHeader({
  productSlugs,
  onlyDifferences,
  onOnlyDifferencesChange,
}: CompareHeaderProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const shareUrl = `/compare?products=${productSlugs.join(",")}`;

  return (
    <Bar>
      <Title>Compare ({productSlugs.length})</Title>
      <Switch
        label="Only differences"
        checked={onlyDifferences}
        onChange={onOnlyDifferencesChange}
      />
      <IconButton
        label="Share comparison"
        icon={<Icon name="share" />}
        disabled={productSlugs.length === 0}
        onClick={() => setShareOpen(true)}
      />
      {shareOpen && (
        <LazyShareDialog
          url={shareUrl}
          title="Product comparison"
          onClose={() => setShareOpen(false)}
        />
      )}
    </Bar>
  );
}

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
  padding-block: ${spacing.md};

  ${breakpoints.md} {
    flex-wrap: nowrap;
    gap: ${spacing.lg};
  }
`;

const Title = styled.h2`
  ${truncate};
  flex: 1;
  font-size: ${fontSize.lg};
`;
