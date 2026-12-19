import { useState } from "react";
import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  pagePadding,
  resetButton,
  spacing,
} from "@example/theme";
import { AskQuestionForm } from "./AskQuestionForm";
import { LazyAllQuestionsDrawer } from "./LazyAllQuestionsDrawer";
import { QuestionItem } from "./QuestionItem";
import { getQuestionsFor } from "./reviewData";

type QuestionsSectionProps = { productSlug: string };

const PREVIEW_COUNT = 2;

export function QuestionsSection({ productSlug }: QuestionsSectionProps) {
  const questions = getQuestionsFor(productSlug);
  const [allOpen, setAllOpen] = useState(false);

  return (
    <Section id="questions" aria-labelledby="questions-title">
      <Title id="questions-title">
        Questions and answers{" "}
        <small>({pluralize(questions.length, "question", "questions")})</small>
      </Title>
      {questions.length > 0 ? (
        <div>
          <ul>
            {questions.slice(0, PREVIEW_COUNT).map((question) => (
              <QuestionItem key={question.id} question={question} />
            ))}
          </ul>
          {questions.length > PREVIEW_COUNT && (
            <AllButton type="button" aria-haspopup="dialog" onClick={() => setAllOpen(true)}>
              All questions ({questions.length})
            </AllButton>
          )}
        </div>
      ) : (
        <p>No questions yet. Ask our team or other customers below.</p>
      )}
      <AskQuestionForm productSlug={productSlug} />
      {allOpen && (
        <LazyAllQuestionsDrawer productSlug={productSlug} onClose={() => setAllOpen(false)} />
      )}
    </Section>
  );
}

const Section = styled.section`
  ${pagePadding};
  padding-block: ${spacing.xl};

  ${breakpoints.lg} {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: ${spacing.xxl};
    align-items: start;
  }
`;

const Title = styled.h2`
  grid-column: 1 / -1;
  margin-bottom: ${spacing.lg};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};

  & small {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.regular};
  }
`;

const AllButton = styled.button`
  ${resetButton};
  ${focusRing};
  margin-block: ${spacing.md};
  color: ${colors.primary};
  font-weight: ${fontWeight.medium};
  text-decoration: underline;
`;
