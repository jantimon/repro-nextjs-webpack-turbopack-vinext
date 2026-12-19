import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, QuantityStepper, TextField } from "@example/ui";
import type { StoreEvent } from "./storeDetails";

type EventSignupDialogProps = { event: StoreEvent; storeName: string; onClose: () => void };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EventSignupDialog({ event, storeName, onClose }: EventSignupDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [people, setPeople] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const emailValid = emailPattern.test(email);
  const total = event.priceCents * people;

  const handleSubmit = (formEvent: FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();
    setTouched(true);
    if (name.trim() !== "" && emailValid) {
      setSubmitted(true);
    }
  };

  return (
    <Dialog open onClose={onClose} title={event.title} size="sm">
      <Summary $done={submitted}>
        {submitted
          ? `See you on ${event.date}! We sent the details to ${email}.`
          : `${event.date} at Cairnline ${storeName}`}
      </Summary>
      {submitted ? (
        <Button onClick={onClose} fullWidth>
          Close
        </Button>
      ) : (
        <Form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Name"
            autoComplete="name"
            value={name}
            error={touched && name.trim() === "" ? "Please enter your name." : undefined}
            onChange={(changeEvent) => setName(changeEvent.target.value)}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            error={touched && !emailValid ? "Please enter a valid email address." : undefined}
            onChange={(changeEvent) => setEmail(changeEvent.target.value)}
          />
          <label>
            Number of people
            <QuantityStepper
              value={people}
              min={1}
              max={Math.min(4, event.spotsLeft)}
              onChange={setPeople}
            />
          </label>
          <Button type="submit" fullWidth>
            {total > 0 ? `Sign up and pay ${formatPrice(total)} in store` : "Sign up for free"}
          </Button>
        </Form>
      )}
    </Dialog>
  );
}

const Summary = styled.p<{ $done: boolean }>`
  margin-bottom: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${({ $done }) =>
    $done &&
    css`
      padding: ${spacing.md};
      background: ${colors.successSubtle};
      color: ${colors.success};
    `}
`;

const Form = styled.form`
  display: grid;
  gap: ${spacing.md};

  label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: ${fontSize.sm};
  }
`;
