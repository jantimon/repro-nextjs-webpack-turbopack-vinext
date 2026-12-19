import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { Accordion } from "@example/ui";
import { clubFaq } from "./editorialContent";

export function ClubFaq() {
  return (
    <Section aria-labelledby="club-faq-title">
      <h2 id="club-faq-title">Questions about the club</h2>
      <Accordion
        defaultOpenId={clubFaq[0]?.id}
        items={clubFaq.map((entry) => ({
          id: entry.id,
          title: entry.question,
          content: <p>{entry.answer}</p>,
        }))}
      />
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  max-width: 72ch;
  padding-block: ${spacing.xl};
`;
