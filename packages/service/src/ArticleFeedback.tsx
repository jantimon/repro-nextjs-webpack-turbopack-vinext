import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { Button, Chip } from "@example/ui";

type ArticleFeedbackProps = { topicId: string };

type Answer = "yes" | "no" | null;

const reasons = [
  "Not what I was looking for",
  "Hard to understand",
  "Out of date",
  "Missing steps",
];

export function ArticleFeedback({ topicId }: ArticleFeedbackProps) {
  const [answer, setAnswer] = useState<Answer>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const toggleReason = (reason: string) =>
    setSelected((current) =>
      current.includes(reason) ? current.filter((entry) => entry !== reason) : [...current, reason],
    );

  if (sent || answer === "yes") {
    return <Box $thanks>Thanks for your feedback. It helps us improve our help pages.</Box>;
  }

  return (
    <Box $thanks={false} aria-labelledby={`feedback-${topicId}`}>
      <p id={`feedback-${topicId}`}>Did this article help?</p>
      {answer === null ? (
        <Answers>
          <Button size="sm" variant="secondary" onClick={() => setAnswer("yes")}>
            Yes
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setAnswer("no")}>
            No
          </Button>
        </Answers>
      ) : (
        <>
          <p>What was missing?</p>
          <Answers>
            {reasons.map((reason) => (
              <Chip
                key={reason}
                selected={selected.includes(reason)}
                onClick={() => toggleReason(reason)}
              >
                {reason}
              </Chip>
            ))}
          </Answers>
          <Button size="sm" disabled={selected.length === 0} onClick={() => setSent(true)}>
            Send feedback
          </Button>
        </>
      )}
    </Box>
  );
}

const Box = styled.section<{ $thanks: boolean }>`
  display: grid;
  gap: ${spacing.sm};
  justify-items: start;
  margin-block: ${spacing.xl};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};
  font-size: ${fontSize.sm};

  ${({ $thanks }) =>
    $thanks &&
    css`
      background: ${colors.successSubtle};
      color: ${colors.success};
    `}
`;

const Answers = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
`;
