import { styled } from "@yak/react";
import { type CategoryId, getCategory } from "@example/data";
import { fontSize, fontWeight, spacing } from "@example/theme";
import { Accordion } from "@example/ui";
import { categoryFaqs } from "./categoryContent";

type CategoryFaqProps = { categoryId: CategoryId };

export function CategoryFaq({ categoryId }: CategoryFaqProps) {
  const category = getCategory(categoryId);
  const entries = categoryFaqs[categoryId];
  if (!category || entries.length === 0) {
    return null;
  }

  return (
    <Wrapper aria-labelledby="category-faq">
      <h2 id="category-faq">Questions about {category.name.toLowerCase()}</h2>
      <Accordion
        items={entries.map((entry, index) => ({
          id: `faq-${index}`,
          title: entry.question,
          content: <p>{entry.answer}</p>,
        }))}
      />
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.lg};
  max-width: 760px;

  & h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }
`;
