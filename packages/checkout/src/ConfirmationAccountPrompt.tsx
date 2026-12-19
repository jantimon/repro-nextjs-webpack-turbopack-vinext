import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { Button, PasswordField } from "@example/ui";

export function ConfirmationAccountPrompt() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();
  const [created, setCreated] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 10) {
      setError("Use at least 10 characters.");
      return;
    }
    setError(undefined);
    setCreated(true);
  };

  return (
    <Box $done={created} aria-labelledby="account-prompt-title">
      <h2 id="account-prompt-title">
        {created ? "Your account is ready" : "Save your details for next time"}
      </h2>
      {created ? (
        <p role="status">This order is now in your account. Sign in to follow it.</p>
      ) : (
        <>
          <p>Set a password to track this order, return items online and collect Club points.</p>
          <Form onSubmit={submit}>
            <PasswordField
              label="Password"
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              error={error}
            />
            <Button type="submit">Create account</Button>
          </Form>
        </>
      )}
    </Box>
  );
}

const Box = styled.section<{ $done: boolean }>`
  ${surface};
  padding: ${spacing.lg};

  & > h2 {
    margin: 0 0 ${spacing.xs};
    font-size: ${fontSize.lg};
  }

  & > p {
    margin: 0 0 ${spacing.md};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $done }) =>
    $done &&
    css`
      border-color: ${colors.success};
      background: ${colors.successSubtle};
    `}
`;

const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${spacing.sm};

  & > :first-child {
    flex: 1 1 240px;
  }
`;
