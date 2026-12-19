import Link from "next/link";
import { useState } from "react";
import { css, styled } from "@yak/react";
import { getCategory, getProductsByCategory } from "@example/data";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Button, Dialog, ProgressBar, RadioGroup } from "@example/ui";
import { GearFinderResult } from "./GearFinderResult";
import { gearFinderQuestions, recommendCategory } from "./homeContent";

const RESULT_COUNT = 3;

export default function GearFinderDialog({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const finished = step >= gearFinderQuestions.length;
  const question = finished ? null : gearFinderQuestions[step];
  const answered = question ? question.id in answers : false;
  const category = finished ? getCategory(recommendCategory(answers)) : undefined;
  const results = category
    ? getProductsByCategory(category.id)
        .filter((product) => product.stock > 0)
        .sort((first, second) => second.rating - first.rating)
        .slice(0, RESULT_COUNT)
    : [];

  function restart() {
    setAnswers({});
    setStep(0);
  }

  return (
    <Dialog open onClose={onClose} title="Gear finder">
      <Progress>
        <ProgressBar
          value={Math.min(step, gearFinderQuestions.length) / gearFinderQuestions.length}
          label={finished ? "Done" : `Question ${step + 1} of ${gearFinderQuestions.length}`}
          tone={finished ? "success" : "primary"}
        />
        <div>
          {gearFinderQuestions.map((item, index) => (
            <StepLabel
              key={item.id}
              type="button"
              $state={index < step ? "done" : index === step ? "current" : "next"}
              disabled={index > step}
              onClick={() => setStep(index)}
            >
              {index + 1}
            </StepLabel>
          ))}
        </div>
      </Progress>

      {question && (
        <Question>
          <legend>{question.question}</legend>
          <RadioGroup
            name={`gear-finder-${question.id}`}
            value={answers[question.id] ?? ""}
            options={question.options.map((option) => ({
              value: option.value,
              title: option.label,
            }))}
            onChange={(value) => setAnswers((previous) => ({ ...previous, [question.id]: value }))}
          />
          <Actions>
            {step > 0 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            <Button disabled={!answered} onClick={() => setStep(step + 1)}>
              {step === gearFinderQuestions.length - 1 ? "Show my gear" : "Next"}
            </Button>
          </Actions>
        </Question>
      )}

      {category && (
        <section aria-live="polite">
          <p>
            Start with <strong>{category.name.toLowerCase()}</strong>. {category.description}
          </p>
          <GearFinderResult products={results} categoryName={category.name} />
          <Actions>
            <Button variant="ghost" onClick={restart}>
              Start again
            </Button>
            <Link href={`/list/${category.id}`} onClick={onClose}>
              All {category.name.toLowerCase()}
            </Link>
          </Actions>
        </section>
      )}
    </Dialog>
  );
}

const Progress = styled.div`
  display: grid;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.lg};

  & > div:last-child {
    display: flex;
    gap: ${spacing.sm};
  }
`;

const StepLabel = styled.button<{ $state: "done" | "current" | "next" }>`
  ${resetButton};
  ${focusRing};
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid ${({ $state }) => ($state === "next" ? colors.border : colors.primary)};
  border-radius: 50%;
  color: ${({ $state }) => ($state === "next" ? colors.textMuted : colors.primary)};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};

  ${({ $state }) =>
    $state === "done" &&
    css`
      background: ${colors.primary};
      color: ${colors.textInverse};
    `}

  &:disabled {
    cursor: default;
  }
`;

const Question = styled.fieldset`
  display: grid;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  border: 0;

  legend {
    margin-bottom: ${spacing.md};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: ${spacing.md};
  margin-top: ${spacing.md};

  a {
    ${focusRing};
    padding: ${spacing.sm} ${spacing.lg};
    border-radius: ${radius.md};
    background: ${colors.primary};
    color: ${colors.textInverse};
    text-decoration: none;
  }
`;
