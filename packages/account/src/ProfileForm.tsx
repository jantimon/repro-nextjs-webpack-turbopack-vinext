import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing, surface } from "@example/theme";
import { Button, Notice, TextField } from "@example/ui";
import { customer } from "./accountData";

type Status = "idle" | "saving" | "saved";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ProfileForm() {
  const [name, setName] = useState(`${customer.firstName} ${customer.lastName}`);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [status, setStatus] = useState<Status>("idle");
  const [emailError, setEmailError] = useState<string>();

  useEffect(() => {
    if (status !== "saving") {
      return;
    }
    const timer = window.setTimeout(() => setStatus("saved"), 700);
    return () => window.clearTimeout(timer);
  }, [status]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!emailPattern.test(email)) {
      setEmailError("Enter an email address like name@example.com.");
      return;
    }
    setEmailError(undefined);
    setStatus("saving");
  };

  const change = (setter: (value: string) => void) => (event: ChangeEvent<HTMLInputElement>) => {
    setter(event.target.value);
    setStatus("idle");
  };

  return (
    <Form onSubmit={submit} aria-labelledby="profile-title" noValidate>
      <h2 id="profile-title">Personal details</h2>
      <Fields>
        <TextField
          label="Full name"
          value={name}
          autoComplete="name"
          required
          onChange={change(setName)}
        />
        <TextField
          label="Email"
          type="email"
          value={email}
          autoComplete="email"
          error={emailError}
          hint="We send order updates to this address."
          onChange={change(setEmail)}
        />
        <TextField
          label="Phone (optional)"
          type="tel"
          value={phone}
          autoComplete="tel"
          hint="Only used by the carrier to arrange delivery."
          onChange={change(setPhone)}
        />
      </Fields>
      {email !== customer.email && status === "saved" && (
        <Notice tone="info">
          We have sent a link to {email}. Your new email is active once you confirm it.
        </Notice>
      )}
      <Footer $saved={status === "saved"}>
        <Button type="submit" disabled={status === "saving"}>
          {status === "saving" ? "Saving…" : "Save changes"}
        </Button>
        <span role="status">{status === "saved" ? "Changes saved" : ""}</span>
      </Footer>
    </Form>
  );
}

const Form = styled.form`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding: ${spacing.lg};

  h2 {
    margin: 0;
    font-size: ${fontSize.lg};
  }

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;

const Fields = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Footer = styled.div<{ $saved: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${({ $saved }) =>
    $saved &&
    css`
      color: ${colors.success};
    `}
`;
