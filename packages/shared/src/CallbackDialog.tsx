import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, RadioGroup, TextField } from "@example/ui";

type CallbackDialogProps = { onClose: () => void; topic?: string };

const timeWindows = [
  { value: "morning", title: "Morning", description: "08:00–12:00" },
  { value: "afternoon", title: "Afternoon", description: "12:00–16:00" },
  { value: "evening", title: "Evening", description: "16:00–20:00, weekdays only" },
];

function isPhoneNumber(value: string): boolean {
  return /^\+?[\d\s()-]{7,}$/.test(value.trim());
}

export default function CallbackDialog({ onClose, topic }: CallbackDialogProps) {
  const [phone, setPhone] = useState("");
  const [timeWindow, setTimeWindow] = useState("morning");
  const [error, setError] = useState<string>();
  const [requested, setRequested] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isPhoneNumber(phone)) {
      setError("Please enter a phone number we can reach you on.");
      return;
    }
    setError(undefined);
    setRequested(true);
  };

  const chosen = timeWindows.find((entry) => entry.value === timeWindow);

  return (
    <Dialog open onClose={onClose} title="Request a call back" size="sm">
      {requested ? (
        <Form $done onSubmit={(event) => event.preventDefault()}>
          <p role="status">
            Thanks. A gear advisor will call {phone} in the {chosen?.title.toLowerCase()} on the
            next working day.
          </p>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </Form>
      ) : (
        <Form $done={false} onSubmit={submit} noValidate>
          {topic && <Topic>About: {topic}</Topic>}
          <TextField
            label="Phone number"
            type="tel"
            autoComplete="tel"
            value={phone}
            error={error}
            onChange={(event) => setPhone(event.target.value)}
          />
          <RadioGroup
            name="callback-window"
            value={timeWindow}
            options={timeWindows}
            onChange={setTimeWindow}
          />
          <Button type="submit">Call me back</Button>
        </Form>
      )}
    </Dialog>
  );
}

const Form = styled.form<{ $done: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  font-size: ${fontSize.sm};

  & > p {
    margin: 0;
  }

  ${({ $done }) =>
    $done &&
    css`
      align-items: flex-start;
      color: ${colors.success};
      font-size: ${fontSize.md};
    `}
`;

const Topic = styled.p`
  padding: ${spacing.sm} ${spacing.md};
  border-left: 3px solid ${colors.primary};
  background: ${colors.primarySubtle};
  color: ${colors.text};
`;
