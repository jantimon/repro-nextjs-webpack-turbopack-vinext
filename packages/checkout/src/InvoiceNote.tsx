import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Notice } from "@example/ui";

export function InvoiceNote() {
  return (
    <Notice title="Pay within 30 days">
      <Terms>
        <li>The invoice comes by email on the day we ship.</li>
        <li>For orders up to €2,000, after a quick credit check.</li>
        <li>No fee if you pay on time; a reminder costs €5.</li>
      </Terms>
    </Notice>
  );
}

const Terms = styled.ul`
  margin: ${spacing.xs} 0 0;
  padding-left: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > li + li {
    margin-top: ${spacing.xxs};
  }
`;
