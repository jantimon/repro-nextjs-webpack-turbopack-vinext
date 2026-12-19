import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, lineClamp2, spacing } from "@example/theme";
import { Button, Dialog, Notice, Select, TextField } from "@example/ui";

type NotifyMeDialogProps = { onClose: () => void; sizes?: string[] };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NotifyMeDialog({ onClose, sizes = [] }: NotifyMeDialogProps) {
  const [size, setSize] = useState("any");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const emailValid = EMAIL_PATTERN.test(email.trim());
  const sizeOptions = [
    { value: "any", label: "Any size" },
    ...sizes.map((option) => ({ value: option, label: option })),
  ];

  function submit(event: FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (emailValid) {
      setSent(true);
    }
  }

  if (sent) {
    return (
      <Dialog open onClose={onClose} title="Back-in-stock alert" size="sm">
        <Notice tone="success" title="We will let you know">
          We send one email to {email.trim()} when {size === "any" ? "it is" : `size ${size} is`}{" "}
          back. No newsletter, no other mail.
        </Notice>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Back-in-stock alert" size="sm">
      <Form onSubmit={submit} noValidate $invalid={touched && !emailValid}>
        <p>Most items are restocked within three weeks. Leave your email and we tell you once.</p>
        {sizes.length > 0 && (
          <Select label="Size" value={size} options={sizeOptions} onChange={setSize} />
        )}
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          error={touched && !emailValid ? "Enter an email like name@example.com" : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Button type="submit" fullWidth>
          Notify me
        </Button>
        <Legal>We delete your address once the alert is sent.</Legal>
      </Form>
    </Dialog>
  );
}

const Form = styled.form<{ $invalid: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  & > p {
    color: ${colors.textMuted};
  }

  ${({ $invalid }) =>
    $invalid &&
    css`
      & > p {
        color: ${colors.text};
      }
    `}
`;

const Legal = styled.small`
  ${lineClamp2};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
