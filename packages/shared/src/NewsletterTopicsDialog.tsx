import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, visuallyHidden } from "@example/theme";
import { Button, Checkbox, Dialog, SegmentedControl } from "@example/ui";

type NewsletterTopicsDialogProps = { onClose: () => void; email: string };

const topics = [
  { id: "hiking", label: "Hiking and trekking" },
  { id: "camping", label: "Camping and bikepacking" },
  { id: "climbing", label: "Climbing and bouldering" },
  { id: "water", label: "Paddling and swimming" },
  { id: "kids", label: "Outdoors with children" },
  { id: "offers", label: "Member offers and sales" },
];

const frequencies = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "seasonal", label: "Each season" },
];

export default function NewsletterTopicsDialog({ onClose, email }: NewsletterTopicsDialogProps) {
  const [chosen, setChosen] = useState<string[]>(["hiking", "offers"]);
  const [frequency, setFrequency] = useState("monthly");

  const setTopic = (id: string, checked: boolean) =>
    setChosen((current) => (checked ? [...current, id] : current.filter((entry) => entry !== id)));

  return (
    <Dialog open onClose={onClose} title="What would you like to read?" size="sm">
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <p>
          We will send trip ideas to <strong>{email}</strong>. Choose the topics you care about.
        </p>
        <fieldset>
          <legend>Topics</legend>
          {topics.map((topic) => (
            <Checkbox
              key={topic.id}
              label={topic.label}
              checked={chosen.includes(topic.id)}
              onChange={(checked) => setTopic(topic.id, checked)}
            />
          ))}
        </fieldset>
        <FieldLabel>How often</FieldLabel>
        <SegmentedControl
          label="How often"
          value={frequency}
          options={frequencies}
          onChange={setFrequency}
        />
        <Button type="submit" disabled={chosen.length === 0}>
          Save {chosen.length} {chosen.length === 1 ? "topic" : "topics"}
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  & > p {
    margin: 0;
    color: ${colors.textMuted};
  }

  & > fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }

  & > fieldset > legend {
    ${visuallyHidden};
  }
`;

const FieldLabel = styled.span`
  color: ${colors.text};
  font-weight: ${fontWeight.medium};
`;
