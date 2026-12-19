import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";

type MaterialTagProps = { material: string };

export function MaterialTag({ material }: MaterialTagProps) {
  const lower = material.toLowerCase();
  const sustainable = ["recycled", "organic", "bio-based", "responsible"].some((word) =>
    lower.includes(word),
  );

  return <Tag data-sustainable={sustainable || undefined}>{material}</Tag>;
}

const Tag = styled.span`
  display: inline-block;
  padding: ${spacing.xxs} ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  color: ${colors.text};
  font-size: ${fontSize.xs};

  &[data-sustainable] {
    border-color: ${colors.success};
    background: ${colors.successSubtle};
    color: ${colors.success};
  }
`;
