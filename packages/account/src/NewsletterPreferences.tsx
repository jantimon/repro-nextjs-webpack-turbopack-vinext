import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { Switch } from "@example/ui";
import { customer } from "./accountData";

const topics = [
  { id: "arrivals", label: "New arrivals", hint: "New gear from our brands, once a month" },
  { id: "deals", label: "Deals", hint: "Sales and club prices, up to twice a week" },
  { id: "guides", label: "Guides and stories", hint: "Packing lists, trip reports and care tips" },
  { id: "events", label: "Store events", hint: "Workshops and talks in stores near you" },
];

export function NewsletterPreferences() {
  const [selected, setSelected] = useState<string[]>(customer.newsletterTopics);

  const toggle = (id: string, checked: boolean) => {
    setSelected((current) => (checked ? [...current, id] : current.filter((item) => item !== id)));
  };

  return (
    <Group>
      <legend>Newsletter</legend>
      <Intro>
        {selected.length === 0
          ? "You receive no newsletters. Order and delivery emails are always sent."
          : "Choose what we email you. You can unsubscribe from every newsletter."}
      </Intro>
      {topics.map((topic) => (
        <Switch
          key={topic.id}
          label={topic.label}
          hint={topic.hint}
          checked={selected.includes(topic.id)}
          onChange={(checked) => toggle(topic.id, checked)}
        />
      ))}
    </Group>
  );
}

const Group = styled.fieldset`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;
  margin: 0;
  padding: ${spacing.lg};

  legend {
    float: left;
    font-size: ${fontSize.lg};
  }
`;

const Intro = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
