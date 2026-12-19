import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Notice } from "@example/ui";

const tips = [
  "Say how and where you used it: a weekend in the hills reads differently from a year of commuting.",
  "Mention your size and build if fit matters, and which size you bought.",
  "Describe what worked and what did not. Both help other customers.",
  "Leave out prices, links and personal details; questions about your order go to customer service.",
];

export function ReviewGuidelines() {
  return (
    <Notice tone="info" title="What makes a helpful review">
      <Tips>
        {tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </Tips>
    </Notice>
  );
}

const Tips = styled.ul`
  display: grid;
  gap: ${spacing.xs};
  margin-top: ${spacing.xs};
  padding-left: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  list-style: disc;
`;
