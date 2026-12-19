import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { breakpoints, colors, fontSize, spacing, visuallyHidden } from "@example/theme";
import { Button, Checkbox, PasswordField, TextField } from "@example/ui";
import { passwordRules } from "./authContent";
import { PasswordStrength } from "./PasswordStrength";
import { TermsNote } from "./TermsNote";

type RegisterFormProps = { onRegistered?: (firstName: string) => void };

type Errors = Partial<Record<"firstName" | "email" | "password" | "consent", string>>;

function validate(values: {
  firstName: string;
  email: string;
  password: string;
  consent: boolean;
}): Errors {
  const errors: Errors = {};
  if (values.firstName.trim() === "") {
    errors.firstName = "Tell us your first name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter an email address like name@example.com.";
  }
  if (!passwordRules.every((rule) => rule.test(values.password))) {
    errors.password = "Your password does not meet all the rules below.";
  }
  if (!values.consent) {
    errors.consent = "Please accept the terms of sale to continue.";
  }
  return errors;
}

export function RegisterForm({ onRegistered }: RegisterFormProps) {
  const [, setStoredFirstName] = useLocalStorage<string | null>("account-first-name", null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate({ firstName, email, password, consent });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setStoredFirstName(firstName.trim());
      onRegistered?.(firstName.trim());
    }, 700);
  }

  return (
    <Form onSubmit={handleSubmit} noValidate aria-busy={pending}>
      <Legend>Your details</Legend>
      <NameRow>
        <TextField
          label="First name"
          autoComplete="given-name"
          value={firstName}
          error={errors.firstName}
          onChange={(event) => setFirstName(event.target.value)}
        />
        <TextField
          label="Last name"
          autoComplete="family-name"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
        />
      </NameRow>
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        hint="We send your order confirmations here."
        value={email}
        error={errors.email}
        onChange={(event) => setEmail(event.target.value.trim())}
      />
      <PasswordField
        label="Password"
        value={password}
        onChange={setPassword}
        autoComplete="new-password"
        error={errors.password}
      />
      <PasswordStrength password={password} />
      <Rules aria-label="Password rules">
        {passwordRules.map((rule) => {
          const met = rule.test(password);
          return (
            <Rule key={rule.id} $met={met}>
              {met ? "✓" : "•"} {rule.label}
            </Rule>
          );
        })}
      </Rules>
      <Checkbox
        label="Send me the Cairnline newsletter with trip ideas and offers"
        checked={newsletter}
        onChange={setNewsletter}
      />
      <Checkbox
        label="I accept the terms of sale and the privacy notice"
        checked={consent}
        onChange={setConsent}
      />
      {errors.consent && (
        <Rules role="alert">
          <Rule $met={false}>{errors.consent}</Rule>
        </Rules>
      )}
      <TermsNote />
      <Button type="submit" size="lg" fullWidth disabled={pending}>
        {pending ? "Creating your account…" : "Create account"}
      </Button>
    </Form>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Legend = styled.h2`
  ${visuallyHidden};
`;

const NameRow = styled.div`
  display: grid;
  gap: ${spacing.lg};

  ${breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Rules = styled.ul`
  display: grid;
  gap: ${spacing.xxs};
  margin-top: -${spacing.sm};
`;

const Rule = styled.li<{ $met: boolean }>`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  list-style: none;

  ${({ $met }) =>
    $met &&
    css`
      color: ${colors.success};
    `}
`;
