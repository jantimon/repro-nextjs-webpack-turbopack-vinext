import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  resetButton,
  spacing,
} from "@example/theme";
import { Button, Checkbox, Notice, PasswordField, TextField, TextLink } from "@example/ui";
import { demoAccount } from "./authContent";
import { LazyForgotPasswordDialog } from "./LazyForgotPasswordDialog";

type SignInFormProps = { onSignedIn?: () => void };

type Status = "idle" | "pending" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInForm({ onSignedIn }: SignInFormProps) {
  const [, setFirstName] = useLocalStorage<string | null>("account-first-name", null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [forgotOpen, setForgotOpen] = useState(false);

  const pending = status === "pending";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailPattern.test(email)) {
      setEmailError("Enter an email address like name@example.com.");
      return;
    }
    setEmailError(undefined);
    setStatus("pending");

    window.setTimeout(() => {
      if (password.length < 8) {
        setStatus("error");
        return;
      }
      const firstName = email === demoAccount.email ? demoAccount.firstName : email.split("@")[0];
      setFirstName(firstName ?? demoAccount.firstName);
      setStatus("idle");
      onSignedIn?.();
    }, 600);
  }

  return (
    <>
      <Form onSubmit={handleSubmit} noValidate aria-busy={pending}>
        {status === "error" && (
          <Notice tone="danger" title="Sign-in failed">
            The email or the password is not right. Check both and try again.
          </Notice>
        )}
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          error={emailError}
          onChange={(event) => setEmail(event.target.value.trim())}
          required
        />
        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />
        <Options>
          <Checkbox label="Keep me signed in" checked={remember} onChange={setRemember} />
          <ForgotButton type="button" onClick={() => setForgotOpen(true)}>
            Forgot password?
          </ForgotButton>
        </Options>
        <Submit $pending={pending}>
          <Button type="submit" size="lg" fullWidth disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </Button>
        </Submit>
        <Footnote>
          No account yet? <TextLink href="/account/register">Create one</TextLink>
        </Footnote>
      </Form>
      {forgotOpen && (
        <LazyForgotPasswordDialog initialEmail={email} onClose={() => setForgotOpen(false)} />
      )}
    </>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Options = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.sm};

  ${breakpoints.sm} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const ForgotButton = styled.button`
  ${resetButton};
  ${focusRing};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  &:hover {
    text-decoration: underline;
  }
`;

const Submit = styled.div<{ $pending: boolean }>`
  margin-top: ${spacing.xs};

  ${({ $pending }) =>
    $pending &&
    css`
      cursor: progress;
      opacity: 0.8;
    `}
`;

const Footnote = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  text-align: center;
`;
