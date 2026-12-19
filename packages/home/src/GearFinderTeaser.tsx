import Link from "next/link";
import { useState } from "react";
import { css, styled } from "@yak/react";
import { getCategory } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { gearFinderQuestions, recommendCategory } from "./homeContent";
import { LazyGearFinderDialog } from "./LazyGearFinderDialog";

export function GearFinderTeaser() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizOpen, setQuizOpen] = useState(false);
  const step = gearFinderQuestions.findIndex((question) => !(question.id in answers));
  const finished = step === -1;
  const current = finished ? null : gearFinderQuestions[step];
  const recommendation = finished ? getCategory(recommendCategory(answers)) : undefined;

  return (
    <Box aria-labelledby="gear-finder-title">
      <h2 id="gear-finder-title">Not sure where to start?</h2>
      <ol aria-hidden>
        {gearFinderQuestions.map((question, index) => (
          <Step key={question.id} $done={finished || index < step} />
        ))}
      </ol>
      {current && (
        <fieldset>
          <legend>
            {step + 1}/{gearFinderQuestions.length} · {current.question}
          </legend>
          {current.options.map((option) => (
            <Option
              key={option.value}
              type="button"
              onClick={() =>
                setAnswers((previous) => ({ ...previous, [current.id]: option.value }))
              }
            >
              {option.label}
            </Option>
          ))}
        </fieldset>
      )}
      {recommendation && (
        <div role="status">
          <p>
            Start with <strong>{recommendation.name.toLowerCase()}</strong>:{" "}
            {recommendation.description}
          </p>
          <Link href={`/list/${recommendation.id}`}>See {recommendation.name.toLowerCase()}</Link>
          <Option type="button" onClick={() => setAnswers({})} $subtle>
            Start again
          </Option>
        </div>
      )}
      <Option type="button" onClick={() => setQuizOpen(true)} $subtle>
        Start the quiz with product picks
      </Option>
      {quizOpen && <LazyGearFinderDialog onClose={() => setQuizOpen(false)} />}
    </Box>
  );
}

const Box = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.accentSubtle};

  fieldset {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.sm};
    margin: 0;
    padding: 0;
    border: 0;
  }

  ol {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${spacing.xs};
    max-width: 240px;
  }

  legend {
    margin-bottom: ${spacing.sm};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    padding: ${spacing.xxl};
  }
`;

const Step = styled.li<{ $done: boolean }>`
  height: 4px;
  border-radius: ${radius.pill};
  background: ${({ $done }) => ($done ? colors.accent : colors.border)};
`;

const Option = styled.button<{ $subtle?: boolean }>`
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid ${colors.accent};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: inherit;
  font: inherit;
  font-size: ${fontSize.sm};
  cursor: pointer;

  &:hover {
    background: ${colors.background};
  }

  ${({ $subtle }) =>
    $subtle &&
    css`
      margin-top: ${spacing.sm};
      border-color: transparent;
      background: transparent;
      color: ${colors.textMuted};
      text-decoration: underline;
    `}
`;
