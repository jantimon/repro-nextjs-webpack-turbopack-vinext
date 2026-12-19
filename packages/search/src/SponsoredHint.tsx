import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Icon, Tooltip } from "@example/ui";

export function SponsoredHint() {
  return (
    <Tooltip
      placement="bottom"
      content="Brands pay for this placement. It does not change the order of the search results."
    >
      <Label>
        Sponsored
        <Icon name="info" size={14} label="Why am I seeing this?" />
      </Label>
    </Tooltip>
  );
}

const Label = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xxs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: help;
`;
