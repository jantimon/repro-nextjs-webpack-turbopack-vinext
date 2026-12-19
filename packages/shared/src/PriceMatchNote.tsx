import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { Notice } from "@example/ui";

const MATCH_DAYS = 14;

export function PriceMatchNote() {
  return (
    <Wrapper>
      <Notice title="Found it cheaper? We match the price">
        Show us a lower price from a store in the country within {MATCH_DAYS} days of your purchase
        and we refund the difference.
      </Notice>
    </Wrapper>
  );
}

const Wrapper = styled.aside`
  margin-block: ${spacing.lg};
  border-radius: ${radius.md};
  outline: 1px solid ${colors.border};
  font-size: ${fontSize.sm};
`;
