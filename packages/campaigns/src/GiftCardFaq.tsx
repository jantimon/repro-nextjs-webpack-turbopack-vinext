import { styled } from "@yak/react";
import { fontSize, spacing } from "@example/theme";
import { Accordion } from "@example/ui";
import { giftCardFaq } from "./campaignContent";

export function GiftCardFaq() {
  const items = giftCardFaq.map((entry) => ({
    id: entry.id,
    title: entry.question,
    content: <p>{entry.answer}</p>,
  }));

  return (
    <Section aria-labelledby="gift-card-faq-title">
      <h2 id="gift-card-faq-title">Questions about gift cards</h2>
      <Accordion items={items} defaultOpenId={items[0]?.id} />
    </Section>
  );
}

const Section = styled.section`
  display: grid;
  gap: ${spacing.md};
  max-width: 48rem;

  h2 {
    font-size: ${fontSize.xl};
  }
`;
