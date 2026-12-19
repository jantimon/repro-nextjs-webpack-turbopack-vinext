import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { Accordion } from "@example/ui";
import { topFaq } from "./helpArticles";

export function TopFaq() {
  return (
    <Wrapper aria-labelledby="top-faq-title">
      <h2 id="top-faq-title">Most asked questions</h2>
      <Accordion
        items={topFaq.map((item) => ({
          id: item.id,
          title: item.question,
          content: <p>{item.answer}</p>,
        }))}
        defaultOpenId={topFaq[0]?.id}
      />
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.md};
  max-width: 760px;
  margin-block: ${spacing.xl};
`;
