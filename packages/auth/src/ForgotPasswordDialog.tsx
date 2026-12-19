import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, Notice, TextField } from "@example/ui";

type ForgotPasswordDialogProps = { onClose: () => void; initialEmail?: string };

type Status = "idle" | "pending" | "sent";

export default function ForgotPasswordDialog({
  onClose,
  initialEmail = "",
}: ForgotPasswordDialogProps) {
  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | undefined>();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Enter the email address you signed up with.");
      return;
    }
    setError(undefined);
    setStatus("pending");
    window.setTimeout(() => setStatus("sent"), 500);
  }

  if (status === "sent") {
    return (
      <Dialog open onClose={onClose} title="Check your inbox" size="sm">
        <Content $sent>
          <Notice tone="success" title="Link sent">
            If an account exists for {email}, you will get an email with a link to set a new
            password. The link is valid for one hour.
          </Notice>
          <p>No email after a few minutes? Look in your spam folder or try again.</p>
          <Actions>
            <Button variant="secondary" onClick={() => setStatus("idle")}>
              Send again
            </Button>
            <Button onClick={onClose}>Back to sign-in</Button>
          </Actions>
        </Content>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Reset your password" size="sm">
      <Content $sent={false}>
        <form onSubmit={handleSubmit} noValidate>
          <p>Enter your email address and we will send you a link to set a new password.</p>
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            error={error}
            onChange={(event) => setEmail(event.target.value.trim())}
          />
          <Button type="submit" fullWidth disabled={status === "pending"}>
            {status === "pending" ? "Sending…" : "Send reset link"}
          </Button>
        </form>
      </Content>
    </Dialog>
  );
}

const Content = styled.div<{ $sent: boolean }>`
  display: grid;
  gap: ${spacing.md};

  form {
    display: grid;
    gap: ${spacing.md};
  }

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $sent }) =>
    $sent &&
    css`
      justify-items: stretch;
      text-align: center;
    `}
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${spacing.sm};
`;
