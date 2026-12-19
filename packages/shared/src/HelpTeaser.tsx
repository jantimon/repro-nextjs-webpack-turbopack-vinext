import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Accordion, Chip, Divider, Section, TextLink } from "@example/ui";
import { ContactCard } from "./ContactCard";
import { faqItems, type HelpTopic, helpTopics } from "./helpContent";

type HelpTeaserProps = { topic?: HelpTopic };

export function HelpTeaser({ topic = "shopping" }: HelpTeaserProps) {
  const [selectedTopic, setSelectedTopic] = useState<HelpTopic>(topic);
  const questions = faqItems.filter((item) => item.topic === selectedTopic);

  return (
    <Section title="Need help?" id="help">
      <Layout>
        <div>
          <Topics aria-label="Help topics">
            {helpTopics.map((helpTopic) => (
              <Chip
                key={helpTopic.id}
                selected={helpTopic.id === selectedTopic}
                onClick={() => setSelectedTopic(helpTopic.id)}
              >
                {helpTopic.label}
              </Chip>
            ))}
          </Topics>
          <Accordion
            key={selectedTopic}
            items={questions.map((item) => ({
              id: item.id,
              title: item.question,
              content: <p>{item.answer}</p>,
            }))}
            defaultOpenId={questions[0]?.id}
          />
          <Divider />
          <TextLink href="/help" withArrow>
            All help topics
          </TextLink>
        </div>
        <ContactCard />
      </Layout>
    </Section>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${breakpoints.lg} {
    grid-template-columns: 2fr 1fr;
    align-items: start;
    gap: ${spacing.xxl};
  }
`;

const Topics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.lg};
`;
