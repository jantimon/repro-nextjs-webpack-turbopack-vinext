import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, radius, spacing, visuallyHidden } from "@example/theme";
import { Button, Checkbox, Dialog, TextField } from "@example/ui";

type ClubJoinDialogProps = { onClose: () => void; onJoined: () => void };

export default function ClubJoinDialog({ onClose, onJoined }: ClubJoinDialogProps) {
  const [email, setEmail] = useState("");
  const [birthday, setBirthday] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  const emailError =
    submitted && !/^\S+@\S+\.\S+$/.test(email) ? "Enter a valid email address" : undefined;
  const consentMissing = submitted && !consent;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!/^\S+@\S+\.\S+$/.test(email) || !consent) {
      return;
    }
    setPending(true);
    window.setTimeout(onJoined, 600);
  }

  return (
    <Dialog open onClose={onClose} title="Join the Cairnline Club" size="sm">
      <Form onSubmit={submit} noValidate>
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          error={emailError}
          onChange={(event) => setEmail(event.target.value)}
        />
        <TextField
          label="Birthday"
          type="date"
          hint="Optional. We send you a voucher on the day."
          value={birthday}
          onChange={(event) => setBirthday(event.target.value)}
        />
        <Consent $missing={consentMissing}>
          <legend>Terms</legend>
          <Checkbox
            label="I accept the club terms and want to receive member offers by email."
            checked={consent}
            onChange={setConsent}
          />
          {consentMissing && (
            <ErrorText role="alert">Please accept the club terms to join.</ErrorText>
          )}
        </Consent>
        <Button type="submit" fullWidth disabled={pending}>
          {pending ? "Joining…" : "Join for free"}
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Consent = styled.fieldset<{ $missing: boolean }>`
  margin: 0;
  padding: ${spacing.sm};
  border: 1px solid transparent;
  border-radius: ${radius.md};

  & > legend {
    ${visuallyHidden};
  }

  ${({ $missing }) =>
    $missing &&
    css`
      border-color: ${colors.danger};
      background: ${colors.dangerSubtle};
    `}
`;

const ErrorText = styled.p`
  margin-top: ${spacing.xs};
  color: ${colors.danger};
  font-size: ${fontSize.sm};
`;
