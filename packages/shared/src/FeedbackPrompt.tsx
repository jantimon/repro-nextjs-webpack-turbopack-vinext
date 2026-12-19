import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";
import { LazyFeedbackDialog } from "./LazyFeedbackDialog";

type FeedbackPromptProps = { pageName: string };

type Answer = "yes" | "no";

export function FeedbackPrompt({ pageName }: FeedbackPromptProps) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (answer) {
    return (
      <>
        <Row role="status">
          {answer === "yes"
            ? "Thanks for letting us know."
            : `Thanks. We will look at how to improve the ${pageName} page.`}
        </Row>
        {dialogOpen && (
          <LazyFeedbackDialog pageName={pageName} onClose={() => setDialogOpen(false)} />
        )}
      </>
    );
  }

  return (
    <Row>
      <span>Was this page helpful?</span>
      <Choice type="button" $tone="yes" onClick={() => setAnswer("yes")}>
        Yes
      </Choice>
      <Choice
        type="button"
        $tone="no"
        onClick={() => {
          setAnswer("no");
          setDialogOpen(true);
        }}
      >
        No
      </Choice>
    </Row>
  );
}

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Choice = styled.button<{ $tone: Answer }>`
  ${resetButton};
  ${focusRing};
  padding: ${spacing.xs} ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};

  ${({ $tone }) =>
    $tone === "yes"
      ? css`
          &:hover {
            border-color: ${colors.success};
            color: ${colors.success};
          }
        `
      : css`
          &:hover {
            border-color: ${colors.danger};
            color: ${colors.danger};
          }
        `}
`;
