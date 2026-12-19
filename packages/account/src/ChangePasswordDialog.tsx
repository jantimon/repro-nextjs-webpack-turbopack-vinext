import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { PasswordStrength } from "@example/auth";
import { focusRing, fontSize, spacing } from "@example/theme";
import { Button, Dialog, PasswordField } from "@example/ui";

type ChangePasswordDialogProps = {
  onClose: () => void;
  onChanged: () => void;
};

const minLength = 10;

export default function ChangePasswordDialog({ onClose, onChanged }: ChangePasswordDialogProps) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const errors = {
    current: current === "" ? "Enter your current password." : undefined,
    next:
      next.length < minLength
        ? `Use at least ${minLength} characters.`
        : next === current
          ? "Choose a password you have not used here before."
          : undefined,
    repeat: repeat !== next ? "The passwords do not match." : undefined,
  };
  const valid = !errors.current && !errors.next && !errors.repeat;

  useEffect(() => {
    if (!saving) {
      return;
    }
    const timer = window.setTimeout(() => {
      onChanged();
      onClose();
    }, 600);
    return () => window.clearTimeout(timer);
  }, [saving, onChanged, onClose]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!valid) {
      return;
    }
    setSaving(true);
  };

  return (
    <Dialog open onClose={onClose} title="Change password" size="sm">
      <Form onSubmit={submit} $saving={saving} noValidate>
        <PasswordField
          label="Current password"
          value={current}
          onChange={setCurrent}
          autoComplete="current-password"
          error={submitted ? errors.current : undefined}
        />
        <ForgotLink href="/account/sign-in">Forgot your password?</ForgotLink>
        <PasswordField
          label="New password"
          value={next}
          onChange={setNext}
          autoComplete="new-password"
          error={submitted ? errors.next : undefined}
        />
        <PasswordStrength password={next} />
        <PasswordField
          label="Repeat new password"
          value={repeat}
          onChange={setRepeat}
          autoComplete="new-password"
          error={submitted ? errors.repeat : undefined}
        />
        <Button type="submit" fullWidth disabled={saving}>
          {saving ? "Saving…" : "Save new password"}
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form<{ $saving: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};

  ${({ $saving }) =>
    $saving &&
    css`
      opacity: 0.6;
      pointer-events: none;
    `}
`;

const ForgotLink = styled(Link)`
  ${focusRing};
  align-self: flex-start;
  margin-top: -${spacing.xs};
  font-size: ${fontSize.sm};
`;
