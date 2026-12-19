import Link from "next/link";
import { css, styled } from "@yak/react";
import { getProduct } from "@example/data";
import { QuestionItem } from "@example/reviews";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { myQuestions } from "./myReviewsData";

export function MyQuestionsList() {
  const unanswered = myQuestions.filter((entry) => entry.question.answers.length === 0).length;

  return (
    <section aria-labelledby="my-questions">
      <h2 id="my-questions">Your questions</h2>
      {unanswered > 0 && (
        <p>
          {unanswered === 1
            ? "One question is still waiting for an answer."
            : `${unanswered} questions are still waiting for an answer.`}{" "}
          We email you when someone replies.
        </p>
      )}
      <ul>
        {myQuestions.map((entry) => {
          const product = getProduct(entry.productSlug);
          const answered = entry.question.answers.length > 0;
          return (
            <Item key={entry.question.id} $answered={answered}>
              {product && (
                <ProductLink href={`/product/${product.slug}/questions`}>
                  {product.name}
                </ProductLink>
              )}
              <ul>
                <QuestionItem question={entry.question} />
              </ul>
            </Item>
          );
        })}
      </ul>
    </section>
  );
}

const Item = styled.li<{ $answered: boolean }>`
  display: grid;
  gap: ${spacing.xs};
  margin-top: ${spacing.md};
  padding: ${spacing.md};
  border-left: 3px solid ${colors.success};
  border-radius: ${radius.sm};
  background: ${colors.surface};

  ${({ $answered }) =>
    !$answered &&
    css`
      border-left-color: ${colors.warning};
      background: ${colors.warningSubtle};
    `}
`;

const ProductLink = styled(Link)`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.medium};

  &:hover {
    color: ${colors.text};
  }
`;
