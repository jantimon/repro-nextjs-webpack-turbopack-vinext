import Link from "next/link";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, spacing } from "@example/theme";
import { QuestionItem } from "@example/reviews";
import { getTopQuestions } from "./productExtras";

type QuestionsTeaserProps = { productSlug: string };

export function QuestionsTeaser({ productSlug }: QuestionsTeaserProps) {
  const questions = getTopQuestions(productSlug).slice(0, 2);
  if (questions.length === 0) {
    return null;
  }
  return (
    <section aria-labelledby="questions-teaser-heading">
      <h2 id="questions-teaser-heading">Questions from customers</h2>
      <List>
        {questions.map((question) => (
          <QuestionItem key={question.id} question={question} />
        ))}
      </List>
      <AllLink href={`/product/${productSlug}/questions`}>All questions</AllLink>
    </section>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-block: ${spacing.md};

  & > li + li {
    padding-top: ${spacing.md};
    border-top: 1px solid ${colors.border};
  }
`;

const AllLink = styled(Link)`
  ${focusRing};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  &:hover {
    color: ${colors.primaryHover};
  }
`;
