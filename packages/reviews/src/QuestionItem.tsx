import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { formatReviewDate, type Question } from "./reviewData";

export function QuestionItem({ question }: { question: Question }) {
  const [showAll, setShowAll] = useState(false);
  const answers = showAll ? question.answers : question.answers.slice(0, 1);
  const hiddenCount = question.answers.length - answers.length;

  return (
    <Item>
      <QuestionText>{question.text}</QuestionText>
      <Meta>
        Asked by {question.author} on{" "}
        <time dateTime={question.date}>{formatReviewDate(question.date)}</time>
      </Meta>
      {question.answers.length === 0 && <Meta>Not answered yet.</Meta>}
      {answers.map((answer) => (
        <Answer key={answer.author} $staff={answer.staff}>
          <p>{answer.text}</p>
          <Meta>
            {answer.author}
            {answer.staff && " · answered by our staff"}
          </Meta>
        </Answer>
      ))}
      {hiddenCount > 0 && (
        <button type="button" onClick={() => setShowAll(true)}>
          Show {hiddenCount} more {hiddenCount === 1 ? "answer" : "answers"}
        </button>
      )}
    </Item>
  );
}

const Item = styled.li`
  padding-block: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};
`;

const QuestionText = styled.p`
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
`;

const Answer = styled.div<{ $staff: boolean }>`
  margin-top: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  border-left: 3px solid ${colors.border};
  font-size: ${fontSize.sm};

  ${({ $staff }) =>
    $staff &&
    css`
      border-left-color: ${colors.primary};
      border-radius: 0 ${radius.sm} ${radius.sm} 0;
      background: ${colors.primarySubtle};
    `}
`;

const Meta = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
