import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";

type Answer = "yes" | "no";

export function SearchFeedback({ query }: { query: string }) {
  const [answer, setAnswer] = useState<Answer | null>(null);

  if (answer) {
    return (
      <Box role="status">
        {answer === "yes"
          ? "Thanks! Glad you found it."
          : `Thanks. We will use your answer to improve the results for “${query}”.`}
      </Box>
    );
  }

  return (
    <Box>
      <span>Did you find what you were looking for?</span>
      {(["yes", "no"] as const).map((option) => (
        <Choice key={option} $positive={option === "yes"} onClick={() => setAnswer(option)}>
          {option === "yes" ? "👍 Yes" : "👎 No"}
        </Choice>
      ))}
    </Box>
  );
}

const Box = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm} ${spacing.md};
  padding: ${spacing.lg};
  border-top: 1px solid ${colors.border};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Choice = styled.button<{ $positive: boolean }>`
  ${resetButton};
  ${focusRing};
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.pill};

  &:hover {
    ${({ $positive }) =>
      $positive
        ? css`
            border-color: ${colors.success};
            background: ${colors.successSubtle};
          `
        : css`
            border-color: ${colors.danger};
            background: ${colors.dangerSubtle};
          `}
  }
`;
